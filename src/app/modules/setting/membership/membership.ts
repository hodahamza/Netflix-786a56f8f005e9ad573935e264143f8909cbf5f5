import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { PlansServices, SubscriptionMeResponse } from '../../Auth/services/plans-services';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-membership',
  imports: [CommonModule, RouterLink],
  templateUrl: './membership.html',
  styleUrl: './membership.css',
})
export class Membership {
  private planService = inject(PlansServices);
  currentPlan!: SubscriptionMeResponse;

  ngOnInit(): void {
    this.planService.getUserPlanDetails().subscribe((res) => {
      console.log(res);

      this.currentPlan = res;
    });
  }

  @ViewChild('aiFab') fab!: ElementRef;
  @ViewChild('aiChatWindow') chatWindow!: ElementRef;
  @ViewChild('chatMessages') chatMessages!: ElementRef;
  @ViewChild('chatInput') chatInput!: ElementRef;

  apiKey: string = 'AIzaSyBd7ewt4q9wk01sNQFJs2_oOs6A_tKBzEQ'; // add your Gemini API key

  messages: { text: string; type: 'user' | 'bot' | 'loading' }[] = [];

  systemContext = `You are a helpful customer support AI for Netflix. Your goal is to assist users
  with questions about their membership, billing, plans (Standard, Premium, Basic),
  and account settings. Be concise, friendly, and helpful. If you don't know the answer, direct them to contact Netflix support.`;

  openChat() {
    this.chatWindow.nativeElement.classList.add('open');
    this.fab.nativeElement.style.opacity = '0';
    this.fab.nativeElement.style.pointerEvents = 'none';
  }

  closeChat() {
    this.chatWindow.nativeElement.classList.remove('open');
    setTimeout(() => {
      this.fab.nativeElement.style.opacity = '1';
      this.fab.nativeElement.style.pointerEvents = 'all';
    }, 300);
  }

  // Add Message to UI
  addMessage(text: string, type: 'user' | 'bot') {
    this.messages.push({ text, type });
    this.scrollToBottom();
  }

  // Add Loading Indicator
  addLoading() {
    this.messages.push({ text: '...', type: 'loading' });
    this.scrollToBottom();
  }

  removeLoading() {
    const index = this.messages.findIndex((m) => m.type === 'loading');
    if (index !== -1) {
      this.messages.splice(index, 1);
    }
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatMessages.nativeElement.scrollTop = this.chatMessages.nativeElement.scrollHeight;
    }, 50);
  }

  async sendMessage() {
    const text = this.chatInput.nativeElement.value.trim();
    if (!text) return;

    this.addMessage(text, 'user');
    this.chatInput.nativeElement.value = '';

    this.addLoading();

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${this.apiKey}`;

    const payload = {
      contents: [{ parts: [{ text }] }],
      systemInstruction: { parts: [{ text: this.systemContext }] },
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log(data);

      this.removeLoading();

      if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        this.addMessage(data.candidates[0].content.parts[0].text, 'bot');
      } else {
        this.addMessage("I'm having trouble connecting right now. Please try again later.", 'bot');
      }
    } catch (error) {
      this.removeLoading();
      this.addMessage('Sorry, something went wrong. Please check your connection.', 'bot');
      console.error(error);
    }
  }
}
