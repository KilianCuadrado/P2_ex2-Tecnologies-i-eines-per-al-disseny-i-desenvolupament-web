import { AfterViewInit, Component, ElementRef, OnDestroy, signal, viewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-video-player',
  templateUrl: './video-player.html',
})
export class VideoPlayerComponent implements AfterViewInit, OnDestroy {
  videoContainer = viewChild<ElementRef<HTMLElement>>('videoContainer');
  isIntersecting = signal(false);

  private observer: IntersectionObserver | null = null;

  videoInfo = {
    title: 'Arctic Monkeys — Do I Wanna Know? (Concierto en directo)',
    album: 'AM · Directo oficial (4:26)',
    poster: '/video/am-concert-poster.webp',
    mp4: '/video/am-showcase.mp4',
    webm: '/video/am-showcase.webm',
    subtitlesEs: '/video/subtitles-es.vtt',
    subtitlesEn: '/video/subtitles-en.vtt',
  };

  ngAfterViewInit() {
    const el = this.videoContainer()?.nativeElement;
    if (!el) return;

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.isIntersecting.set(true);
              this.observer?.disconnect();
              break;
            }
          }
        },
        { rootMargin: '150px 0px', threshold: 0.1 }
      );
      this.observer.observe(el);
    } else {
      this.isIntersecting.set(true);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
