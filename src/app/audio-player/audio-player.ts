import { Component, ElementRef, computed, effect, input, signal, viewChild } from '@angular/core';
import { ALBUMS_DATA, AlbumData, AlbumSong } from '../data/albums.data';

@Component({
  imports: [],
  selector: 'app-audio-player',
  templateUrl: './audio-player.html',
})
export class AudioPlayerComponent {
  albumInput = input<AlbumData | null>(null, { alias: 'album' });
  audioRef = viewChild<ElementRef<HTMLAudioElement>>('audioEl');

  albums = ALBUMS_DATA;
  selectedAlbum = signal('AM');
  trackId = signal(1);
  retryCount = signal(0);
  audioError = signal('');
  estado = signal('');

  private autoNext = false;

  activeAlbum = computed<AlbumData>(() => {
    const fromInput = this.albumInput();
    if (fromInput) return fromInput;
    return this.albums.find((a) => a.title === this.selectedAlbum()) ?? this.albums[5] ?? this.albums[0];
  });

  pista = computed<AlbumSong>(() => {
    const album = this.activeAlbum();
    return album.songs.find((s) => s.id === this.trackId()) ?? album.songs[0];
  });

  sources = computed(() => {
    const album = this.activeAlbum();
    const song = this.pista();
    const folder = encodeURIComponent(album.folder);
    const file = encodeURIComponent(song.filePrefix);
    return {
      key: `${album.folder}/${song.filePrefix}#${this.retryCount()}`,
      mp3: `/${folder}/${file}.mp3`,
      ogg: `/${folder}/${file}.ogg`,
      wav: `/${folder}/${file}.wav`,
    };
  });

  constructor() {
    // Reproduce automáticamente al cambiar de pista o al terminar la anterior
    effect(() => {
      const audio = this.audioRef()?.nativeElement;
      if (audio && this.autoNext) {
        this.autoNext = false;
        audio.play().catch(() => {});
      }
    });
  }

  selectAlbum(title: string) {
    this.autoNext = false;
    this.audioError.set('');
    this.estado.set('');
    this.selectedAlbum.set(title);
    this.trackId.set(1);
  }

  selectPista(id: number) {
    this.audioError.set('');
    this.estado.set('');
    if (id === this.pista().id) {
      this.audioRef()?.nativeElement.play().catch(() => {});
      return;
    }
    this.autoNext = true;
    this.trackId.set(id);
  }

  prev() {
    const songs = this.activeAlbum().songs;
    const i = songs.findIndex((s) => s.id === this.pista().id);
    if (i > 0) this.selectPista(songs[i - 1].id);
  }

  next() {
    const songs = this.activeAlbum().songs;
    const i = songs.findIndex((s) => s.id === this.pista().id);
    if (i >= 0 && i < songs.length - 1) this.selectPista(songs[i + 1].id);
  }

  onEnded() {
    const songs = this.activeAlbum().songs;
    const i = songs.findIndex((s) => s.id === this.pista().id);
    if (i >= 0 && i < songs.length - 1) {
      this.selectPista(songs[i + 1].id);
    } else {
      this.estado.set('Has llegado al final de la lista de reproducción.');
    }
  }

  onError() {
    this.audioError.set(`No se pudo cargar «${this.pista().name}». Prueba a reintentar o pasa a la siguiente.`);
  }

  retry() {
    this.audioError.set('');
    this.autoNext = true;
    this.retryCount.set(this.retryCount() + 1);
  }
}
