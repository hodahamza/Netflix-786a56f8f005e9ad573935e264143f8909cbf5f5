import { Component, ElementRef, inject, OnDestroy, OnInit, AfterViewInit, signal, ViewChild, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MediaService } from '../../../movie/services/media-service';
import { IEpisode, ISeason, ITvshow } from '../../../movie/interfaces/itvshow-response';
import { IMovie } from '../../../movie/interfaces/imovie-response';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { PreviousRouteService } from '../../../../../shared/services/previousRoute/previous-route-service';
import { VideoPlayerService } from './vedio-player-service';
import { StorageService } from '../../../../../shared/services/storageService/storage-service';
import { mediaPlayService } from './mediaPlayService';

type MediaData = {
  title: string;
  description: string;
  episodeTitle?: string;
  episodeNumber?: number;
  releaseYear?: number;
  rating?: number;
  duration?: number;
} | null;

type NextEpisodeData = {
  seasonNumber: number;
  episodeNumber: number;
  episodeTitle?: string;
  videoUrl: string;
  img?: string;
  description?: string;
} | null;

@Component({
  selector: 'app-media-play',
  imports: [CommonModule],
  templateUrl: './media-play.html',
  styleUrl: './media-play.css',
})
export class MediaPlay implements OnInit, AfterViewInit, OnDestroy {
  // =============================================
  // SERVICES & REFS
  // =============================================
  private router = inject(Router);
  private mediaService = inject(MediaService);
  private prevRouteService = inject(PreviousRouteService);
  private playerService = inject(VideoPlayerService);
  private storageService = inject(StorageService);
  private mediaPlayService = inject(mediaPlayService);
  private route = inject(ActivatedRoute);
  
  @ViewChild('videoContainer') videoContainer!: ElementRef;
  @ViewChild('videoElement') videoElement!: ElementRef;

  // =============================================
  // SIGNALS & STATE
  // =============================================
  vedioUrl = signal('');
  media = signal<IMovie | ITvshow | null>(null);
  data = signal<MediaData>(null);
  nextEpisodeModalData = signal<NextEpisodeData>(null);
  isSeeking = signal(false);
  seekingTime = signal(0);

  // =============================================
  // MEDIA INFO
  // =============================================
  id = '';
  type: number = -1;
  seasonNumber: number = -1;
  episodeNumber: number = 0;
  seasons: ISeason[] = [];
  currentSeason!: ISeason;
  currentSeasonNumber = 1;
  currentSeasonEpisodes: IEpisode[] = [];

  // =============================================
  // UI STATE
  // =============================================
  showControls = true;
  showSkipAnimation = false;
  skipDirection: 'forward' | 'backward' = 'forward';
  showPlayPauseAnimation = false;
  playPauseIcon: 'play' | 'pause' = 'play';
  showVolumeSlider = false;
  showSettingsMenu = false;
  showEpisodesModal = false;
  showSeasonsModal = false;
  showNextEpisodeModal = false;
  expandedEpisodeIndex = 0;

  // Next Episode Auto-Play
  showNextPopup = false;
  nextCountdown = 5;
  nextInterval: any = null;

  // Overlay
  showOverlay = false;
  instantHide = false;
  private overlayTimeout?: number;

  // =============================================
  // FLAGS
  // =============================================
  private videoElementReady = false;
  private hasMouseMoved = false;
  private isDraggingVolume = false;

  // =============================================
  // TIMEOUTS
  // =============================================
  private controlsTimeout?: number;
  private skipAnimationTimeout?: number;
  private playPauseAnimationTimeout?: number;
  private episodesModalTimeout?: number;
  private nextEpisodeModalTimeout?: number;
  private volumeTimeOut?: number;

  // =============================================
  // NAVIGATION
  // =============================================
  previousUrl: string = '';
  private routerSub?: Subscription;

  // =============================================
  // EVENT HANDLERS (bound)
  // =============================================
  private boundOnVideoPlay = this.onVideoPlay.bind(this);
  private boundOnVideoPause = this.onVideoPause.bind(this);

  // =============================================
  // GETTERS
  // =============================================
  get playbackSpeeds() {
    return [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];
  }

  get qualityOptions() {
    return ['Auto', '1080p', '720p', '480p', '360p'];
  }

  get subtitleOptions() {
    return ['Off', 'English', 'Arabic', 'French', 'Spanish'];
  }

  get currentPlaybackSpeed() {
    return this.playerService.getState().playbackSpeed;
  }

  get currentQuality() {
    return this.playerService.getState().quality;
  }

  get currentSubtitle() {
    return this.playerService.getState().subtitle;
  }

  get isPlaying() {
    return this.playerService.isPlaying();
  }

  get currentTime() {
    return this.playerService.currentTime();
  }

  get duration() {
    return this.playerService.duration();
  }

  get progress() {
    return this.playerService.progress();
  }

  get isMuted() {
    return this.playerService.getState().isMuted;
  }

  get volume() {
    return this.playerService.getState().volume;
  }

  // =============================================
  // KEYBOARD SHORTCUTS
  // =============================================
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

    switch(event.code) {
      case 'Space':
        event.preventDefault();
        this.togglePlay();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.skipTime(-10);
        break;
      case 'ArrowRight':
        event.preventDefault();
        this.skipTime(10);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.volumeUp();
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.volumeDown();
        break;
      case 'KeyM':
        event.preventDefault();
        this.toggleMute();
        break;
      case 'KeyF':
        event.preventDefault();
        this.toggleFullscreen();
        break;
    }
  }

  @HostListener('document:mousemove', ['$event'])
  onDocumentMouseMove(event: MouseEvent): void {
    if (this.isDraggingVolume) {
      const volumeTrack = document.querySelector('.volume-track') as HTMLElement;
      if (volumeTrack) {
        const rect = volumeTrack.getBoundingClientRect();
        const pos = (event.clientY - rect.top) / rect.height;
        const volume = Math.max(0, Math.min(1, 1 - pos));
        this.playerService.setVolume(volume);
      }
    }
  }

  @HostListener('document:mouseup')
  onDocumentMouseUp(): void {
    this.isDraggingVolume = false;
  }

  // =============================================
  // LIFECYCLE HOOKS
  // =============================================
  ngOnInit(): void {
    const profileId = this.storageService.getProfileId();
    this.playerService.setProfileId(profileId!);
    this.previousUrl = this.prevRouteService.getPreviousUrl();

    this.route.queryParamMap.subscribe(params => {
      this.id = params.get('id') ?? '';
      this.type = Number(params.get('type')) ?? -1;
      this.seasonNumber = Number(params.get("seasonNumber")) ?? -1;
      this.episodeNumber = Number(params.get("episodeNumber")) ?? 0;
    });

    console.log('📊 Media Info:', {
      id: this.id,
      type: this.type === 0 ? 'Movie' : 'TV Show',
      season: this.seasonNumber,
      episode: this.episodeNumber,
    });

    if (this.type === 0) {
      this.loadMovie();
    } else if (this.type === 1) {
      this.loadTvShow();
    }
  }

  ngAfterViewInit(): void {
    const video = this.videoElement?.nativeElement;
    if (!video) {
      console.error('❌ Video element not found!');
      return;
    }

    this.playerService.registerVideoElement(video, false);
    
    video.addEventListener('play', this.boundOnVideoPlay);
    video.addEventListener('pause', this.boundOnVideoPause);
    video.addEventListener('ended', () => this.onVideoEnded());
    video.addEventListener('seeking', () => this.onSeeking());
    video.addEventListener('seeked', () => this.onSeeked());
    
    video.addEventListener('loadedmetadata', () => {
      console.log('📹 Metadata loaded');
      this.loadSavedProgress();
      this.prepareNextEpisodeModal();
    }, { once: true });

    this.videoElementReady = true;
  }

  ngOnDestroy(): void {
    console.log('🧹 Component destroying');
    
    this.playerService.saveProgressToAPI().catch(err => {
      console.error('❌ Failed to save on destroy:', err);
    });

    this.playerService.clearGlobalSettings();
    this.playerService.unregisterVideoElement();
    this.clearAllTimeouts();
    
    const video = this.videoElement?.nativeElement;
    if (video) {
      video.removeEventListener('play', this.boundOnVideoPlay);
      video.removeEventListener('pause', this.boundOnVideoPause);
    }

    this.routerSub?.unsubscribe();
  }

  updateQueryParam(seasonNum: number, episodeNum: number) {
    const currentParams = { ...this.route.snapshot.queryParams };
    currentParams['seasonNumber'] = seasonNum;
    currentParams['episodeNumber'] = episodeNum;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: currentParams,
    });
  }

  // =============================================
  // DATA LOADING
  // =============================================
  private loadMovie(): void {
    this.mediaService.getMovieById(this.id).subscribe({
      next: (res) => {
        const movie = res.Data;
        console.log('🎬 Movie loaded:', movie.Title);

        this.playerService.setVideoUrl(movie.VideoUrl, {
          mediaId: this.id,
          mediaType: this.type
        });
        
        this.media.set(movie);
        this.data.set({
          title: movie.Title,
          description: movie.Description,
          releaseYear: movie.ReleaseYear!,
          rating: movie.AgeRating!,
          duration: movie.DurationMinutes!,
        });
        this.vedioUrl.set(movie.VideoUrl);

        if (this.videoElementReady) {
          const video = this.videoElement.nativeElement;
          this.playerService.registerVideoElement(video, false);
        }
      },
      error: (err) => console.error('❌ Error loading movie:', err)
    });
  }

  private loadTvShow(): void {
    this.mediaService.getTvShowById(this.id).subscribe({
      next: (res) => {
        const tvShow = res.Data;
        console.log('📺 TV Show loaded:', tvShow.Title);

        this.media.set(tvShow);
        this.seasons = tvShow.Seasons!;

        let targetEpisode: IEpisode;
        
        if (this.seasonNumber === -1) {
          const season = tvShow.Seasons?.[0];
          targetEpisode = season?.Episodes?.[0]!;
          this.currentSeason = season!;
          this.seasonNumber = 1;
          this.episodeNumber = 1;
        } else {
          const season = tvShow.Seasons?.find(s => s.SeasonNumber === this.seasonNumber);
          this.currentSeason = season!;
          targetEpisode = season?.Episodes?.find(e => e.EpisodeNumber === this.episodeNumber)!;
        }

        this.playerService.setVideoUrl(targetEpisode.VideoUrl, {
          mediaId: targetEpisode.Id,
          mediaType: this.type,
          seasonNumber: this.seasonNumber,
          episodeNumber: this.episodeNumber
        });

        this.data.set({
          title: tvShow.Title,
          description: tvShow.Description,
          episodeTitle: targetEpisode.Title,
          episodeNumber: targetEpisode.EpisodeNumber,
        });
        this.vedioUrl.set(targetEpisode.VideoUrl);

        if (this.videoElementReady) {
          const video = this.videoElement.nativeElement;
          this.playerService.registerVideoElement(video, false);
        }

        this.prepareNextEpisodeModal();
      },
      error: (err) => console.error('❌ Error loading TV show:', err)
    });
  }

  getNextEpisode() {
    console.log("from next Getepisode", this.seasonNumber, this.episodeNumber);
    
    if (!this.seasons || this.seasons.length === 0) return null;

    const seasonIndex = this.seasons.findIndex(s => s.SeasonNumber === this.seasonNumber);
    if (seasonIndex === -1) return null;

    const season = this.seasons[seasonIndex];
    const episodeIndex = season.Episodes.findIndex(e => e.EpisodeNumber === this.episodeNumber);
    if (episodeIndex === -1) return null;

    const nextEpisode = season.Episodes[episodeIndex + 1];
    if (nextEpisode) {
      return {
        id: nextEpisode.Id,
        seasonNumber: season.SeasonNumber,
        episodeNumber: nextEpisode.EpisodeNumber,
        episodeTitle: nextEpisode.Title,
        videoUrl: nextEpisode.VideoUrl,
      };
    }

    const nextSeason = this.seasons[seasonIndex + 1];
    if (nextSeason && nextSeason.Episodes.length > 0) {
      const firstEpisode = nextSeason.Episodes[0];
      return {
        id: firstEpisode.Id,
        seasonNumber: nextSeason.SeasonNumber,
        episodeNumber: firstEpisode.EpisodeNumber,
        episodeTitle: firstEpisode.Title,
        videoUrl: firstEpisode.VideoUrl,
      };
    }

    return null;
  }

  playNextEpisode(): void {
    const nextEps = this.getNextEpisode();
    console.log('⏭️ Playing next episode', nextEps);

    this.showNextPopup = false;
    this.updateNextEpisodeData();

    // ✅ انتظر الفيديو يتحمل، بعدين اجيب الـ progress
    const video = this.videoElement?.nativeElement;
    if (video) {
      const onMetadataLoaded = () => {
        console.log('📹 Next episode metadata loaded');
        this.loadSavedProgress();
        video.removeEventListener('loadedmetadata', onMetadataLoaded);
      };
      
      video.addEventListener('loadedmetadata', onMetadataLoaded);
      video.load(); // ✅ اجبر الفيديو يتحمل من جديد
    }
  }

  playEpisodeFromModal(episode: IEpisode): void {
    this.episodeNumber = episode.EpisodeNumber;
    this.showEpisodesModal = false;

    this.data.set({
      title: this.media()?.Title!,
      description: this.media()?.Description!,
      episodeTitle: episode.Title,
      episodeNumber: episode.EpisodeNumber,
    });
    
    this.vedioUrl.set(episode.VideoUrl);
    this.updateQueryParam(episode.SeasonNumber, episode.EpisodeNumber);
    this.prepareNextEpisodeModal()
    this.playerService.setVideoUrl(episode.VideoUrl, {
      mediaId: episode.Id,
      mediaType: this.type,
      seasonNumber: this.seasonNumber,
      episodeNumber: this.episodeNumber
    });

    console.log('📺 Loading episode from modal:', episode.Id);

    // ✅ انتظر الفيديو يتحمل، بعدين اجيب الـ progress
    const video = this.videoElement?.nativeElement;
    if (video) {
      const onMetadataLoaded = () => {
        console.log('📹 Episode metadata loaded');
        this.loadSavedProgress();
        video.removeEventListener('loadedmetadata', onMetadataLoaded);
      };
      
      video.addEventListener('loadedmetadata', onMetadataLoaded);
      video.load(); // ✅ اجبر الفيديو يتحمل من جديد
    }
  }

  private updateNextEpisodeData(): void {
    const nextEps = this.getNextEpisode();
    if (!nextEps) return;
    console.log("from update next episode", nextEps);
    
    this.seasonNumber = nextEps.seasonNumber;
    this.episodeNumber = nextEps.episodeNumber;
    this.updateQueryParam(nextEps.seasonNumber, nextEps.episodeNumber);
    this.currentSeason = this.seasons.find(s => s.SeasonNumber === nextEps.seasonNumber)!;
    
    this.playerService.setVideoUrl(nextEps.videoUrl, {
      mediaId: nextEps.id,
      mediaType: this.type,
      seasonNumber: this.seasonNumber,
      episodeNumber: this.episodeNumber
    });
    
    this.data.set({
      title: this.media()?.Title!,
      description: this.media()?.Description!,
      episodeTitle: nextEps.episodeTitle,
      episodeNumber: nextEps.episodeNumber,
    });
    this.vedioUrl.set(nextEps.videoUrl);
    this.prepareNextEpisodeModal()
  }

  prepareNextEpisodeModal(): void {
    const nextEp = this.getNextEpisode();
    if (!nextEp) {
      this.nextEpisodeModalData.set(null);
      return;
    }

    this.nextEpisodeModalData.set({
      seasonNumber: nextEp.seasonNumber,
      episodeNumber: nextEp.episodeNumber,
      episodeTitle: nextEp.episodeTitle,
      videoUrl: nextEp.videoUrl,
      img: this.media()?.PosterUrl,
      description: this.media()?.Description,
    });
  }

  // =============================================
  // LOAD SAVED PROGRESS FROM API
  // =============================================
  private loadSavedProgress(): void {
    console.log('🔄 Loading saved progress...');
    
    this.playerService.loadProgressFromAPI()
      .then(progressSeconds => {
        const video = this.videoElement?.nativeElement;
        if (!video) {
          console.error('❌ Video element not found');
          return;
        }

        const duration = video.duration;
        
        // ✅ تأكد ان الـ duration جاهز
        if (!duration || duration === 0 || isNaN(duration)) {
          console.warn('⚠️ Duration not ready yet, retrying...');
          setTimeout(() => this.loadSavedProgress(), 100);
          return;
        }

        if (progressSeconds && progressSeconds > 0) {
          const watchedPercent = (progressSeconds / duration) * 100;
          
          // ✅ لو شاف أقل من 5% أو أكتر من 90% ابدأ من الأول
          if (watchedPercent < 5) {
            console.log(`⏩ Only ${watchedPercent.toFixed(1)}% watched - starting fresh`);
            video.currentTime = 0;
            return;
          }

          if (watchedPercent >= 90) {
            console.log('✅ Video was almost finished - starting fresh');
            video.currentTime = 0;
            return;
          }

          console.log(`⏩ Restoring to ${progressSeconds.toFixed(2)}s (${watchedPercent.toFixed(1)}%)`);
          video.currentTime = progressSeconds;
          this.playerService.updateCurrentTimeSignal(progressSeconds);
          
          // ✅ وقف الفيديو عشان المستخدم يضغط play لو عايز
          this.playerService.pause();
        } else {
          console.log('ℹ️ No saved progress - starting fresh');
          video.currentTime = 0;
        }
      })
      .catch(err => {
        console.error('❌ Failed to load progress:', err);
        alert('Failed to load your progress. Starting from beginning.');
        const video = this.videoElement?.nativeElement;
        if (video) video.currentTime = 0;
      });
  }

  // =============================================
  // PLAYBACK CONTROL
  // =============================================
  private playVideo(): void {
    console.log('▶️ Starting playback');
    this.playerService.play();
    this.prepareNextEpisodeModal();
  }

  togglePlay(): void {
    this.playerService.togglePlay();
    this.resetControlsTimeout();
    this.showPlayPauseIndicator();
  }

  togglePlayFromButton(event: Event): void {
    event.stopPropagation();
    this.togglePlay();
  }

  skipTime(seconds: number): void {
    this.playerService.skipTime(seconds);
    this.resetControlsTimeout();

    this.skipDirection = seconds > 0 ? 'forward' : 'backward';
    this.showSkipAnimation = true;

    if (this.skipAnimationTimeout) {
      clearTimeout(this.skipAnimationTimeout);
    }

    this.skipAnimationTimeout = window.setTimeout(() => {
      this.showSkipAnimation = false;
    }, 800);
  }

  // =============================================
  // VIDEO EVENTS
  // =============================================
  private onVideoPlay(): void {
    if (this.overlayTimeout) {
      clearTimeout(this.overlayTimeout);
      this.overlayTimeout = undefined;
    }

    this.instantHide = true;
    this.showOverlay = false;

    window.setTimeout(() => {
      this.instantHide = false;
    }, 50);

    this.resetControlsTimeout();
  }

  private onVideoPause(): void {
    if (this.overlayTimeout) {
      clearTimeout(this.overlayTimeout);
      this.overlayTimeout = undefined;
    }

    this.instantHide = true;
    this.showOverlay = false;

    this.overlayTimeout = window.setTimeout(() => {
      this.overlayTimeout = undefined;
      this.instantHide = false;
      this.showOverlay = true;
    }, 4000);
    console.log('pused');
    
    this.playerService.saveProgressToAPI().catch(err => {
      console.error('❌ Failed to save on pause:', err);
    });
  }

  private onVideoEnded(): void {
    console.log('✅ Video ended');
    this.showNextPopup = true;
    this.nextCountdown = 5;

    this.nextInterval = setInterval(() => {
      this.nextCountdown--;
      if (this.nextCountdown <= 0) {
        clearInterval(this.nextInterval);
        this.playNextEpisode();
      }
    }, 1000);
  }

  cancelAutoNext(): void {
    this.showNextPopup = false;
    if (this.nextInterval) {
      clearInterval(this.nextInterval);
    }
  }

  private onSeeking(): void {
    this.isSeeking.set(true);
  }

  private onSeeked(): void {
    setTimeout(() => {
      this.isSeeking.set(false);
    }, 300);
  }

  // =============================================
  // SEEK BAR
  // =============================================
  handleSeek(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    const time = pos * this.duration;

    this.seekingTime.set(time);
    this.playerService.updateCurrentTimeSignal(time);
    this.playerService.seekTo(time);
    this.resetControlsTimeout();
  }

  onSeekBarMouseMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    const time = pos * this.duration;
    this.seekingTime.set(time);
  }

  // =============================================
  // VOLUME CONTROL
  // =============================================
  volumeUp(): void {
    const newVolume = Math.min(1, this.volume + 0.1);
    this.playerService.setVolume(newVolume);
    this.resetControlsTimeout();
  }

  volumeDown(): void {
    const newVolume = Math.max(0, this.volume - 0.1);
    this.playerService.setVolume(newVolume);
    this.resetControlsTimeout();
  }

  toggleMute(): void {
    this.playerService.toggleMute();
    this.resetControlsTimeout();
  }

  handleVolumeChange(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const pos = (event.clientY - rect.top) / rect.height;
    const volume = Math.max(0, Math.min(1, 1 - pos));
    this.playerService.setVolume(volume);
  }

  onVolumeMouseDown(event: MouseEvent): void {
    this.isDraggingVolume = true;
    this.handleVolumeChange(event);
    event.preventDefault();
  }

  onVolumeMouseEnter(): void {
    this.showVolumeSlider = true;
    if (this.showSettingsMenu) {
      this.showSettingsMenu = false;
    }
  }

  onVolumeMouseLeave(): void {
    this.volumeTimeOut = window.setTimeout(() => {
      this.showVolumeSlider = false;
    }, 500);
  }

  onVolumeSliderMouseEnter(): void {
    if (this.volumeTimeOut) {
      clearTimeout(this.volumeTimeOut);
      this.volumeTimeOut = undefined;
    }
  }

  onVolumeSliderMouseLeave(): void {
    this.showVolumeSlider = false;
  }

  // =============================================
  // SETTINGS MENU
  // =============================================
  toggleSettings(event: Event): void {
    event.stopPropagation();
    this.showSettingsMenu = !this.showSettingsMenu;
    if (this.showSettingsMenu) {
      this.showVolumeSlider = false;
    }
  }

  changePlaybackSpeed(speed: number): void {
    this.playerService.setPlaybackSpeed(speed);
    this.showSettingsMenu = false;
  }

  changeQuality(quality: string): void {
    this.playerService.setQuality(quality);
    this.showSettingsMenu = false;
  }

  changeSubtitle(subtitle: string): void {
    this.playerService.setSubtitle(subtitle);
    this.showSettingsMenu = false;
  }

  // =============================================
  // FULLSCREEN
  // =============================================
  toggleFullscreen(): void {
    const element = this.videoContainer.nativeElement;
    this.playerService.toggleFullscreen(element);
    this.resetControlsTimeout();
  }

  // =============================================
  // CONTROLS VISIBILITY
  // =============================================
  onMouseMove(): void {
    this.hasMouseMoved = true;

    if (this.overlayTimeout) {
      clearTimeout(this.overlayTimeout);
      this.overlayTimeout = undefined;
    }

    this.instantHide = true;
    this.showOverlay = false;

    this.overlayTimeout = window.setTimeout(() => {
      this.overlayTimeout = undefined;
      if (!this.isPlaying) {
        this.instantHide = false;
        this.showOverlay = true;
      }
    }, 3000);

    this.resetControlsTimeout();
  }

  private resetControlsTimeout(): void {
    this.showControls = true;

    if (this.controlsTimeout) {
      clearTimeout(this.controlsTimeout);
    }

    this.controlsTimeout = window.setTimeout(() => {
      if (this.isPlaying) {
        this.showControls = false;
      }
    }, 3000);
  }

  private showPlayPauseIndicator(): void {
    this.playPauseIcon = this.isPlaying ? 'play' : 'pause';
    this.showPlayPauseAnimation = true;

    if (this.playPauseAnimationTimeout) {
      clearTimeout(this.playPauseAnimationTimeout);
    }

    this.playPauseAnimationTimeout = window.setTimeout(() => {
      this.showPlayPauseAnimation = false;
    }, 800);
  }

  // =============================================
  // EPISODES MODAL
  // =============================================
  onEpisodesButtonMouseEnter(): void {
    if (this.episodesModalTimeout) {
      clearTimeout(this.episodesModalTimeout);
      this.episodesModalTimeout = undefined;
    }

    if (this.showNextEpisodeModal) {
      this.showNextEpisodeModal = false;
      if (this.nextEpisodeModalTimeout) {
        clearTimeout(this.nextEpisodeModalTimeout);
        this.nextEpisodeModalTimeout = undefined;
      }
    }

    if (this.showSettingsMenu) {
      this.showSettingsMenu = false;
    }

    if (!this.currentSeason || !this.currentSeason.Episodes) {
      console.error('❌ No episodes available!');
      return;
    }

    this.currentSeasonNumber = this.currentSeason.SeasonNumber;
    this.currentSeasonEpisodes = this.currentSeason.Episodes;

    const currentEpisodeIndex = this.currentSeasonEpisodes.findIndex(
      e => e.EpisodeNumber === this.episodeNumber
    );

    this.expandedEpisodeIndex = currentEpisodeIndex !== -1 ? currentEpisodeIndex : 0;
    this.showEpisodesModal = true;
  }

  onEpisodesButtonMouseLeave(): void {
    this.episodesModalTimeout = window.setTimeout(() => {
      this.showEpisodesModal = false;
    }, 500);
  }

  onEpisodesModalMouseEnter(): void {
    if (this.episodesModalTimeout) {
      clearTimeout(this.episodesModalTimeout);
      this.episodesModalTimeout = undefined;
    }
  }

  onEpisodesModalMouseLeave(): void {
    this.showEpisodesModal = false;
  }

  toggleEpisode(index: number): void {
    if (this.expandedEpisodeIndex === index) {
      return;
    }
    this.expandedEpisodeIndex = index;
  }

  onBackToSeasonsClick(): void {
    console.log('🔙 Back to seasons clicked');
    this.showSeasonsModal = true;
  }

  selectSeason(season: ISeason): void {
    this.currentSeason = season;
    this.currentSeasonNumber = season.SeasonNumber;
    this.seasonNumber = season.SeasonNumber;
    this.currentSeasonEpisodes = season.Episodes;
    this.showSeasonsModal = false;
    this.expandedEpisodeIndex = 0;
  }

  // =============================================
  // NEXT EPISODE MODAL
  // =============================================
  onNextButtonMouseEnter(): void {
    if (this.nextEpisodeModalTimeout) {
      clearTimeout(this.nextEpisodeModalTimeout);
      this.nextEpisodeModalTimeout = undefined;
    }

    if (this.showEpisodesModal) {
      this.showEpisodesModal = false;
      if (this.episodesModalTimeout) {
        clearTimeout(this.episodesModalTimeout);
        this.episodesModalTimeout = undefined;
      }
    }

    if (this.showSettingsMenu) {
      this.showSettingsMenu = false;
    }

    if (this.showSeasonsModal) {
      this.showSeasonsModal = false;
    }

    this.showNextEpisodeModal = true;
  }

  onNextButtonMouseLeave(): void {
    this.nextEpisodeModalTimeout = window.setTimeout(() => {
      this.showNextEpisodeModal = false;
    }, 500);
  }

  onModalMouseEnter(): void {
    if (this.nextEpisodeModalTimeout) {
      clearTimeout(this.nextEpisodeModalTimeout);
      this.nextEpisodeModalTimeout = undefined;
    }
  }

  onModalMouseLeave(): void {
    this.showNextEpisodeModal = false;
  }

  // =============================================
  // NAVIGATION
  // =============================================
  onBackClick(event: Event): void {
    event.stopPropagation();
    this.resetControlsTimeout();

    if (this.previousUrl && this.previousUrl !== '/media-play') {
      this.router.navigateByUrl(this.previousUrl);
    } else {
      this.router.navigateByUrl('/layout');
    }
  }

  // =============================================
  // HELPERS
  // =============================================
  formatTime(seconds: number): string {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  preventPropagation(event: Event): void {
    event.stopPropagation();
  }

  private clearAllTimeouts(): void {
    const timeouts = [
      this.controlsTimeout,
      this.skipAnimationTimeout,
      this.playPauseAnimationTimeout,
      this.overlayTimeout,
      this.episodesModalTimeout,
      this.nextEpisodeModalTimeout,
      this.volumeTimeOut,
    ];

    timeouts.forEach(timeout => {
      if (timeout) clearTimeout(timeout);
    });

    if (this.nextInterval) {
      clearInterval(this.nextInterval);
    }
  }
}