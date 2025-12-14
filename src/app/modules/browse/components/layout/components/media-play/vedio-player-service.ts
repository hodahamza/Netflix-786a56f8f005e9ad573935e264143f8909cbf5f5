import { Injectable, signal, computed, Inject, PLATFORM_ID, OnDestroy, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Subject, interval, firstValueFrom, Subscription } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { mediaPlayService } from './mediaPlayService';

interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  volume: number;
  playbackSpeed: number;
  quality: string;
  subtitle: string;
  isFullscreen: boolean;
  videoUrl?: string;
  mediaId?: string;
  mediaType?: number;
  seasonNumber?: number;
  episodeNumber?: number;
}

interface GlobalSettings {
  volume: number;
  isMuted: boolean;
  playbackSpeed: number;
  quality: string;
  subtitle: string;
}

@Injectable({ providedIn: 'root' })
export class VideoPlayerService implements OnDestroy {
  private isBrowser: boolean;
  private destroy$ = new Subject<void>();
  private videoDestroy$ = new Subject<void>(); // ✅ منفصل عن الـ service destroy
  private autoSaveSubscription?: Subscription; // ✅ نتحكم فيه بشكل مباشر
  private mediaPlayService = inject(mediaPlayService);
  private profileId: string = '';

  // State Management
  private playerStateSubject = new BehaviorSubject<PlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    isMuted: false,
    volume: 1,
    playbackSpeed: 1,
    quality: 'Auto',
    subtitle: 'Off',
    isFullscreen: false,
  });

  playerState$ = this.playerStateSubject.asObservable();

  // Signals
  isPlaying = signal(false);
  currentTime = signal(0);
  duration = signal(0);
  progress = computed(() => {
    const time = this.currentTime();
    const dur = this.duration();
    return dur > 0 ? (time / dur) * 100 : 0;
  });

  private videoElement: HTMLVideoElement | null = null;
  private attached = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.loadGlobalSettings();
      // this.startAutoSave(); // ✅ يبدأ مرة واحدة بس
    }
  }

  // =============================================
  // PROFILE ID SETTER
  // =============================================

  setProfileId(profileId: string): void {
    this.profileId = profileId;
    console.log('👤 Profile ID set:', profileId);
  }

  // =============================================
  // VIDEO ELEMENT REGISTRATION
  // =============================================

  registerVideoElement(video: HTMLVideoElement, restorePosition: boolean = false): void {
    console.log('📹 Registering video element, restore:', restorePosition);
    this.videoElement = video;
    
    if (this.attached) {
      console.log('⚠️ Already attached, cleaning up old listeners');
      this.videoDestroy$.next(); // ✅ بس ينضف الـ video listeners، مش كل حاجة
    }
    
    this.attached = true;
    this.attachVideoListeners(video);
    this.restorePlaybackSpeed();
    this.restoreVolume();
  }

  unregisterVideoElement(): void {
    if (this.videoElement) {
      console.log('🔌 Unregistering video element');
      this.videoDestroy$.next(); // ✅ بس ينضف الـ video listeners
      this.attached = false;
      this.videoElement = null;
    }
  }

  // =============================================
  // VIDEO STATE MANAGEMENT
  // =============================================

  setVideoUrl(url: string, metadata?: {
    mediaId?: string;
    mediaType?: number;
    seasonNumber?: number;
    episodeNumber?: number;
  }): void {
    console.log('🎯 Setting video URL:', url, metadata);
    const currentState = this.playerStateSubject.value;
    
    this.playerStateSubject.next({ 
      ...currentState, 
      videoUrl: url,
      currentTime: 0,
      duration: 0,
      ...metadata
    });

    this.currentTime.set(0);
    this.duration.set(0);
  }

  // =============================================
  // API SAVE & LOAD
  // =============================================

  async saveProgressToAPI(): Promise<void> {
    const state = this.playerStateSubject.value;
    console.log('staaaaaaate',state);
    
    if (!state.videoUrl || !state.mediaId || !this.profileId) {
      console.log('⚠️ Missing data for API save:', {
        hasUrl: !!state.videoUrl,
        hasMediaId: !!state.mediaId,
        hasProfileId: !!this.profileId
      });
      return;
    }

    if (state.duration === 0) {
      console.log('⚠️ Duration is 0, skipping save');
      return;
    }

    // ✅ تطبيق الـ 5% rule
    const watchedPercent = (state.currentTime / state.duration) * 100;
    if (watchedPercent < 1) {
      console.log(`⚠️ Only ${watchedPercent.toFixed(1)}% watched, skipping save (minimum 5%)`);
      return;
    }

    // ✅ تحويل لـ TimeSpan
    const progressTimeSpan = this.mediaPlayService.convertSecondsToTimeSpan(state.currentTime);

    try {
      await firstValueFrom(
        this.mediaPlayService.saveVedioHistory(
          state.mediaId,
          this.profileId,
          progressTimeSpan
        )
      );
      console.log(`💾 Saved to API: ${progressTimeSpan} (${watchedPercent.toFixed(1)}%)`);
    } catch (error) {
      console.error('❌ API save failed:', error);
    }
  }

  async loadProgressFromAPI(): Promise<number | null> {
    if (!this.profileId) {
      console.error('❌ No profile ID set');
      return null;
    }
    const contentId = this.playerStateSubject.value.mediaId
    try {
      console.log('from tryyyyyyyy' , contentId , this.profileId);
      
      const response = await firstValueFrom(
        this.mediaPlayService.getSavedVedioHistory(contentId!, this.profileId)
      );

      console.log('resss' , response);
      
      if (response.Success && response.Data > 0) {
        console.log(`📥 Loaded progress from API: ${response.Data}s`);
        return response.Data;
      }

      console.log('ℹ️ No saved progress found');
      return null;
    } catch (error) {
      console.error('❌ API load failed:', error);
      throw error;
    }
  }

  // =============================================
  // AUTO SAVE (كل 30 ثانية)
  // =============================================

  // private startAutoSave(): void {
  //   // ✅ لو في subscription قديم، نلغيه الأول
  //   if (this.autoSaveSubscription) {
  //     this.autoSaveSubscription.unsubscribe();
  //   }

  //   this.autoSaveSubscription = interval(5000) // ✅ كل 30 ثانية
  //     .pipe(takeUntil(this.destroy$)) // ✅ بس يتوقف لما الـ service يتدمر
  //     .subscribe(() => {
  //       const state = this.playerStateSubject.value;
        
  //       console.log('⏰ Auto-save check:', {
  //         duration: state.duration,
  //         currentTime: state.currentTime,
  //         isPlaying: state.isPlaying
  //       });

  //       if (state.duration > 0 && state.currentTime > 0 && state.isPlaying) {
  //         this.saveProgressToAPI().catch(err => {
  //           console.error('❌ Auto-save failed:', err);
  //         });
  //       }
  //     });

  //   console.log('✅ Auto-save started (every 30s)');
  // }

  // =============================================
  // VIDEO LISTENERS
  // =============================================

  private attachVideoListeners(video: HTMLVideoElement): void {
    // ✅ استخدم videoDestroy$ بدل destroy$
    video.addEventListener('timeupdate', () => {
      if (!this.videoElement) return;
      const time = this.videoElement.currentTime;
      this.currentTime.set(time);
      this.updateState({ currentTime: time }); // ✅ مهم جداً!
    });

    video.addEventListener('loadedmetadata', () => {
      if (!this.videoElement) return;
      const duration = this.videoElement.duration;
      console.log('📹 Metadata loaded, duration:', duration);
      this.duration.set(duration);
      this.updateState({ duration }); // ✅ مهم جداً!
    });

    video.addEventListener('play', () => {
      this.isPlaying.set(true);
      this.updateState({ isPlaying: true });
    });

    video.addEventListener('pause', () => {
      this.isPlaying.set(false);
      this.updateState({ isPlaying: false });
    });

    video.addEventListener('ended', () => {
      this.isPlaying.set(false);
      this.updateState({ isPlaying: false });
    });

    video.addEventListener('volumechange', () => {
      if (!this.videoElement) return;
      this.updateState({ 
        volume: this.videoElement.volume, 
        isMuted: this.videoElement.muted 
      });
      this.saveGlobalSettings();
    });
  }

  // =============================================
  // PLAYBACK CONTROLS
  // =============================================

  togglePlay(): void {
    if (!this.videoElement) return;
    if (this.videoElement.paused) {
      this.videoElement.play().catch(err => console.error('▶️ Play failed:', err));
    } else {
      this.videoElement.pause();
    }
  }

  play(): void {
    if (!this.videoElement) return;
    this.videoElement.play().catch(err => console.error('▶️ Play failed:', err));
  }

  pause(): void {
    if (!this.videoElement) return;
    this.videoElement.pause();
  }

  seekTo(time: number): void {
    if (!this.videoElement) return;
    console.log('⏩ Seeking to:', time);
    this.videoElement.currentTime = time;
    this.currentTime.set(time);
    this.updateState({ currentTime: time });
  }

  skipTime(seconds: number): void {
    if (!this.videoElement) return;
    const newTime = Math.max(0, Math.min(
      this.videoElement.duration, 
      this.videoElement.currentTime + seconds
    ));
    this.seekTo(newTime);
  }

  updateCurrentTimeSignal(time: number): void {
    this.currentTime.set(time);
    this.updateState({ currentTime: time });
  }

  // =============================================
  // VOLUME CONTROLS
  // =============================================

  setVolume(volume: number): void {
    if (!this.videoElement) return;
    const clampedVolume = Math.max(0, Math.min(1, volume));
    this.videoElement.volume = clampedVolume;
    this.videoElement.muted = clampedVolume === 0;
  }

  toggleMute(): void {
    if (!this.videoElement) return;
    this.videoElement.muted = !this.videoElement.muted;
  }

  volumeUp(): void {
    if (!this.videoElement) return;
    this.setVolume(this.videoElement.volume + 0.1);
  }

  volumeDown(): void {
    if (!this.videoElement) return;
    this.setVolume(this.videoElement.volume - 0.1);
  }

  // =============================================
  // PLAYBACK SPEED
  // =============================================

  setPlaybackSpeed(speed: number): void {
    if (!this.videoElement) return;
    this.videoElement.playbackRate = speed;
    this.updateState({ playbackSpeed: speed });
    this.saveGlobalSettings();
  }

  // =============================================
  // QUALITY & SUBTITLES
  // =============================================

  setQuality(quality: string): void {
    this.updateState({ quality });
    this.saveGlobalSettings();
  }

  setSubtitle(subtitle: string): void {
    this.updateState({ subtitle });
    this.saveGlobalSettings();
  }

  // =============================================
  // FULLSCREEN
  // =============================================

  toggleFullscreen(container: HTMLElement): void {
    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => 
        console.error('🖥️ Fullscreen failed:', err)
      );
      this.updateState({ isFullscreen: true });
    } else {
      document.exitFullscreen();
      this.updateState({ isFullscreen: false });
    }
  }

  // =============================================
  // STATE HELPERS
  // =============================================

  private updateState(partial: Partial<PlayerState>): void {
    const current = this.playerStateSubject.value;
    this.playerStateSubject.next({ ...current, ...partial });
  }

  getState(): PlayerState {
    return this.playerStateSubject.value;
  }

  // =============================================
  // RESTORE FUNCTIONS
  // =============================================

  private restorePlaybackSpeed(): void {
    if (!this.videoElement) return;
    const speed = this.playerStateSubject.value.playbackSpeed;
    this.videoElement.playbackRate = speed;
  }

  private restoreVolume(): void {
    if (!this.videoElement) return;
    const state = this.playerStateSubject.value;
    this.videoElement.volume = state.volume;
    this.videoElement.muted = state.isMuted;
  }

  // =============================================
  // GLOBAL SETTINGS
  // =============================================

  private saveGlobalSettings(): void {
    if (!this.isBrowser) return;
    
    const state = this.playerStateSubject.value;
    const settings: GlobalSettings = {
      volume: state.volume,
      isMuted: state.isMuted,
      playbackSpeed: state.playbackSpeed,
      quality: state.quality,
      subtitle: state.subtitle,
    };

    try {
      localStorage.setItem('video_global_settings', JSON.stringify(settings));
      console.log('💾 Global settings saved');
    } catch (error) {
      console.error('❌ Failed to save global settings:', error);
    }
  }

  private loadGlobalSettings(): void {
    if (!this.isBrowser) return;
    
    try {
      const data = localStorage.getItem('video_global_settings');
      if (data) {
        const settings = JSON.parse(data) as GlobalSettings;
        this.updateState(settings);
        console.log('✅ Global settings loaded');
      }
    } catch (error) {
      console.error('❌ Failed to load global settings:', error);
    }
  }

  clearGlobalSettings(): void {
    if (!this.isBrowser) return;
    
    try {
      localStorage.removeItem('video_global_settings');
      console.log('🗑️ Cleared global settings');
    } catch (error) {
      console.error('❌ Failed to clear global settings:', error);
    }
  }

  // =============================================
  // CLEANUP
  // =============================================

  ngOnDestroy(): void {
    this.destroy$.next(); // ✅ يوقف الـ auto-save
    this.destroy$.complete();
    this.videoDestroy$.next(); // ✅ ينضف الـ video listeners
    this.videoDestroy$.complete();
    
    if (this.autoSaveSubscription) {
      this.autoSaveSubscription.unsubscribe();
    }
    
    this.videoElement = null;
  }
}