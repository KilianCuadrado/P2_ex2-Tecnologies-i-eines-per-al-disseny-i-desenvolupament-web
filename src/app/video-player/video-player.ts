import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-video-player',
  templateUrl: './video-player.html',
})
export class VideoPlayerComponent implements AfterViewInit, OnDestroy {
  videoBox = viewChild<ElementRef<HTMLElement>>('videoBox');
  videoRef = viewChild<ElementRef<HTMLVideoElement>>('videoEl');

  isVisible = signal(false);
  isPlaying = signal(false);
  isMuted = signal(false);
  volume = signal(1);
  tiempo = signal(0);
  duracion = signal(0);
  speed = signal(1);
  subsOn = signal(true);
  subLang = signal<'es' | 'en'>('es');
  videoError = signal('');

  showQuiz = signal(false);
  quizDone = signal(false);
  respuesta = signal<number | null>(null);

  speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
  private observer: IntersectionObserver | null = null;
  private lastVol = 1;

  videoInfo = {
    title: 'Arctic Monkeys — Do I Wanna Know? (Concierto en directo)',
    album: 'AM · Directo oficial (4:23)',
    poster: '/video/am-concert-poster.webp',
    mp4: '/video/am-showcase.mp4',
    webm: '/video/am-showcase.webm',
    subtitlesEs: '/video/subtitles-es.vtt',
    subtitlesEn: '/video/subtitles-en.vtt',
  };

  // Momentos con información complementaria sincronizada con el vídeo
  datos = [
    {
      id: 'riff',
      start: 6,
      end: 27,
      titulo: 'Guitarra de 12 cuerdas',
      texto: 'Alex Turner abre la canción con el riff principal en guitarra de 12 cuerdas y la batería de Matt Helders.',
    },
    {
      id: 'single',
      start: 28,
      end: 44,
      titulo: 'Primer single de AM (2013)',
      texto: 'Se publicó en junio de 2013 como adelanto del quinto álbum y consolidó el éxito mundial de la banda.',
    },
    {
      id: 'chorus',
      start: 72,
      end: 105,
      titulo: 'Producción y sonido nocturno',
      texto: 'Producida por James Ford y Ross Orton, mezcla rock psicodélico con ritmos inspirados en el R&B y el hip-hop.',
    },
  ];

  // Capítulos para saltar directamente a cada parte del concierto
  capitulos = [
    { id: 'intro', titulo: 'Intro y aplausos', time: 0 },
    { id: 'verso1', titulo: 'Primer verso', time: 28 },
    { id: 'estribillo', titulo: 'Primer estribillo', time: 71 },
    { id: 'puente', titulo: 'Segundo verso y puente', time: 117 },
    { id: 'final', titulo: 'Estribillo y riff final', time: 159 },
  ];

  // Pregunta interactiva que pausa el vídeo automáticamente
  quiz = {
    time: 45,
    pregunta: '¿En qué año se publicó el álbum «AM», al que pertenece «Do I Wanna Know?»?',
    opciones: ['2006', '2011', '2013', '2018'],
    correcta: 2,
    info: '«AM» salió en septiembre de 2013 y fue producido por James Ford y Ross Orton.',
  };

  datoActivo = computed(() => {
    const t = this.tiempo();
    return this.datos.find((d) => t >= d.start && t <= d.end) ?? null;
  });

  capActivo = computed(() => {
    const t = this.tiempo();
    let active = this.capitulos[0].id;
    for (const c of this.capitulos) {
      if (t >= c.time) active = c.id;
    }
    return active;
  });

  ngAfterViewInit() {
    const el = this.videoBox()?.nativeElement;
    if (!el) return;

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.isVisible.set(true);
            this.observer?.disconnect();
          }
        },
        { rootMargin: '150px 0px', threshold: 0.1 }
      );
      this.observer.observe(el);
    } else {
      this.isVisible.set(true);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private getVideo() {
    return this.videoRef()?.nativeElement ?? null;
  }

  togglePlay() {
    const v = this.getVideo();
    if (!v || this.videoError() || this.showQuiz()) return;

    if (v.paused || v.ended) {
      if (!this.quizDone() && v.currentTime >= this.quiz.time) {
        this.openQuiz(v);
        return;
      }
      v.play().catch(() => this.isPlaying.set(false));
    } else {
      v.pause();
    }
  }

  restart() {
    const v = this.getVideo();
    if (!v || this.videoError()) return;

    this.showQuiz.set(false);
    this.quizDone.set(false);
    this.respuesta.set(null);
    v.currentTime = 0;
    this.tiempo.set(0);
    v.play().catch(() => this.isPlaying.set(false));
  }

  toggleMute() {
    const v = this.getVideo();
    if (!v) return;

    if (v.muted || v.volume === 0) {
      v.muted = false;
      v.volume = this.lastVol > 0 ? this.lastVol : 0.7;
      this.volume.set(v.volume);
      this.isMuted.set(false);
    } else {
      this.lastVol = v.volume;
      v.muted = true;
      this.isMuted.set(true);
    }
  }

  setVolume(e: Event) {
    const v = this.getVideo();
    const val = Number((e.target as HTMLInputElement).value);
    if (!v) return;

    v.volume = val;
    v.muted = val === 0;
    if (val > 0) this.lastVol = val;
    this.volume.set(val);
    this.isMuted.set(val === 0);
  }

  onSeek(e: Event) {
    this.goTo(Number((e.target as HTMLInputElement).value));
  }

  goTo(sec: number) {
    const v = this.getVideo();
    if (!v || this.videoError() || this.showQuiz()) return;

    if (!this.quizDone() && sec >= this.quiz.time) {
      v.currentTime = this.quiz.time;
      this.tiempo.set(this.quiz.time);
      this.openQuiz(v);
      return;
    }

    v.currentTime = sec;
    this.tiempo.set(sec);
  }

  setSpeed(e: Event) {
    const rate = Number((e.target as HTMLSelectElement).value);
    this.speed.set(rate);
    const v = this.getVideo();
    if (v) v.playbackRate = rate;
  }

  toggleSubs() {
    this.subsOn.set(!this.subsOn());
    this.syncSubs();
  }

  changeSubLang() {
    this.subLang.set(this.subLang() === 'es' ? 'en' : 'es');
    this.subsOn.set(true);
    this.syncSubs();
  }

  syncSubs() {
    const v = this.getVideo();
    if (!v?.textTracks) return;

    for (let i = 0; i < v.textTracks.length; i++) {
      const track = v.textTracks[i];
      track.mode = this.subsOn() && track.language === this.subLang() ? 'showing' : 'hidden';
    }
  }

  responder(i: number) {
    if (this.quizDone()) return;
    this.respuesta.set(i);
    this.quizDone.set(true);
  }

  seguirVideo() {
    if (!this.quizDone()) return;
    this.showQuiz.set(false);
    const v = this.getVideo();
    if (!v) return;

    if (v.currentTime <= this.quiz.time) {
      v.currentTime = this.quiz.time + 0.3;
    }
    v.play().catch(() => this.isPlaying.set(false));
  }

  onMeta() {
    const v = this.getVideo();
    if (!v) return;

    this.videoError.set('');
    if (Number.isFinite(v.duration)) this.duracion.set(v.duration);
    v.playbackRate = this.speed();
    v.volume = this.volume();
    v.muted = this.isMuted();
    this.syncSubs();
  }

  onTime() {
    const v = this.getVideo();
    if (!v) return;

    this.tiempo.set(v.currentTime);
    if (!this.quizDone() && !this.showQuiz() && v.currentTime >= this.quiz.time) {
      v.currentTime = this.quiz.time;
      this.tiempo.set(this.quiz.time);
      this.openQuiz(v);
    }
  }

  onError() {
    this.isPlaying.set(false);
    this.videoError.set('No se ha podido cargar el vídeo. Comprueba la conexión o pulsa en reintentar.');
  }

  retry() {
    this.videoError.set('');
    this.getVideo()?.load();
  }

  formatTime(sec: number): string {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const min = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${min < 10 ? '0' : ''}${min}:${s < 10 ? '0' : ''}${s}`;
  }

  private openQuiz(v: HTMLVideoElement) {
    v.pause();
    this.isPlaying.set(false);
    this.showQuiz.set(true);
  }
}
