import { Component, inject } from '@angular/core';
import { LoadingService } from '../core/loading.service';

@Component({
  selector: 'workspace-loader',
  standalone: true,
  templateUrl: './workspace-loader.component.html',
  styleUrl: './workspace-loader.component.scss'
})
export class WorkspaceLoaderComponent {
  readonly loading = inject(LoadingService);
}
