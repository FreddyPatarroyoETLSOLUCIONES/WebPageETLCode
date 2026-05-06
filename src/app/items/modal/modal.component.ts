import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalInfo } from '../../Models/modalInfo';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent {
  @Input() modalInfo: ModalInfo = new ModalInfo();
  @Input() show: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() accept = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }

  onAccept(): void {
    this.accept.emit();
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onClose();
    }
  }
}
