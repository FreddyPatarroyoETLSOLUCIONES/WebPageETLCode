import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Text } from '../../../helpers/texts';
import { CookieConsentService } from '../../../services/cookie-consent.service';
import { ModalComponent } from '../../../items/modal/modal.component';
import { ModalInfo } from '../../../Models/modalInfo';
import { ModalType } from '../../../Models/modalTypes';

@Component({
  selector: 'app-sub-footer',
  imports: [CommonModule, ModalComponent],
  templateUrl: './sub-footer.component.html',
  styleUrl: './sub-footer.component.css'
})
export class SubFooterComponent implements OnInit{
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  logo!: string;
  text1!: string;
  socialNetworks!: any[];
  title1!: string;
  menuFooter!: string[];
  img!: string[];
  buttonFile!: any;
  text2!: string;
  file!: File;
  fileName!: string;
  fileSize!: number;
  openModal: boolean = false;
  modalInfo: ModalInfo = new ModalInfo();
  counterFiles: number = 0;

  constructor(private router: Router, private cookieService: CookieConsentService) {}

  ngOnInit(): void {
    this.logo = Text.Footer.SubFooter.Logo;
    this.text1 = Text.Footer.SubFooter.Text1;
    this.socialNetworks = Text.Footer.SubFooter.socialNetworks;
    this.title1 = Text.Footer.SubFooter.Title1;
    this.menuFooter = Text.Footer.SubFooter.Menu;
    this.img = Text.Footer.SubFooter.Img;
    this.buttonFile = Text.Footer.SubFooter.ButtonFile;
    this.text2 = Text.Footer.SubFooter.Text2;
    this.counterFiles = parseInt(sessionStorage.getItem('fileCount') || '0');
  }
  
  openCookieSettings(): void {
    this.cookieService.revokeConsent();
  }

  scrollToSection(section: string): void {
    const sectionMap: { [key: string]: string } = {
      'Inicio': 'navbar',
      'Servicio': 'carousel',
      'Productos': 'products',
    };
    if (section === 'Inicio') {
      this.router.navigate(['/principal']);
    }
    if (section === 'Servicio') {
      this.router.navigate(['/principal']);
    }
    if (section === 'Productos') {
      this.router.navigate(['/principal']);
    }
    if (section === 'Nosotros') {
      this.router.navigate(['/aboutUs']);
    } else {
      const sectionId = sectionMap[section];
      const sectionElement = document.getElementById(sectionId);

      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
  
  onFileSelected() {
    const files = this.fileInput.nativeElement.files;
    if (files && files.length > 0) {
      this.file = files[0];
      this.fileName = files[0].name;
      this.fileSize = parseFloat((files[0].size / (1024 * 1024)).toFixed(2));
      if (this.fileSize > 3) {
        this.openModal = true;
        this.modalInfo = new ModalInfo(`El archivo "${this.fileName}" excede el tamaño máximo permitido de 3 MB.`, ModalType.Alert);
        this.file = new File([], '');
        this.fileSize = 0;
        this.fileName = '';
      }else if(this.counterFiles > 3){
        this.openModal = true;
        this.modalInfo = new ModalInfo(`Has alcanzado el límite de 3 archivos enviados.`, ModalType.Alert);
        this.file = new File([], '');
        this.fileSize = 0;
        this.fileName = '';
      }else{
        this.openModal = true;
        this.modalInfo = new ModalInfo(`¿Deseas enviar el archivo "${this.fileName}"?`, ModalType.Confirmation);
      }
    } else {
      this.file = new File([], '');
      this.fileSize = 0;
      this.fileName = '';
      this.openModal = true;
      this.modalInfo = new ModalInfo('Error al seleccionar el archivo, intente nuevamente.', ModalType.Error);
    }
  }

  sendFile(): void {
    // Aquí puedes implementar la lógica para enviar el archivo al servidor
    console.log('Archivo enviado:', this.fileName, 'Tamaño:', this.fileSize, 'MB');
    this.countFiles();
    this.openModal = true;
    this.modalInfo = new ModalInfo(`Archivo "${this.fileName}" enviado exitosamente.`, ModalType.Success);
  }

  closeModal(): void {
    this.file = new File([], '');
    this.fileSize = 0;
    this.fileName = '';
    this.openModal = false;
    this.modalInfo = new ModalInfo();
  }

  countFiles(): void {
    const counter = parseInt(sessionStorage.getItem('fileCount') || '0') + 1;
    sessionStorage.setItem('fileCount', counter.toString());
    this.counterFiles = counter;
  }

}
