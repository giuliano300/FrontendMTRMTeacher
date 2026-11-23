import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly pending = signal(0);
  readonly active = computed(() => this.pending() > 0);
  readonly visible = signal(false);
  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;

  begin(): () => void {
    this.pending.update(value => value + 1);
    clearTimeout(this.hideTimer);
    if (!this.visible() && !this.showTimer) {
      this.showTimer = setTimeout(() => {
        this.showTimer = undefined;
        if (this.active()) this.visible.set(true);
      }, 180);
    }
    let finished = false;
    return () => {
      if (finished) return;
      finished = true;
      this.pending.update(value => Math.max(0, value - 1));
      if (this.active()) return;
      clearTimeout(this.showTimer);
      this.showTimer = undefined;
      this.hideTimer = setTimeout(() => this.visible.set(false), 180);
    };
  }
}
