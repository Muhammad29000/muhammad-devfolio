import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {

  private readonly email = 'mars95614@gmail.com';
  private readonly whatsapp = '923273729144';

  private getFormData(): {
    name: string;
    senderEmail: string;
    subject: string;
    message: string;
  } | null {

    const name = (document.getElementById('contactName') as HTMLInputElement).value.trim();

    const senderEmail = (document.getElementById('contactEmail') as HTMLInputElement).value.trim();

    const subject = (document.getElementById('contactSubject') as HTMLInputElement).value.trim();

    const message = (document.getElementById('contactMessage') as HTMLTextAreaElement).value.trim();

    if (!name || !senderEmail || !subject || !message) {
      alert('Please fill in all fields.');
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      alert('Please enter a valid email address.');
      return null;
    }

    return { name, senderEmail, subject, message };
  }

  sendWhatsApp(): void {

    const data = this.getFormData();

    if (!data) return;

    const text = `Hello Muhammad,

Name: ${data.name}
Email: ${data.senderEmail}
Subject: ${data.subject}

Message:
${data.message}`;

    const url = `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  sendEmail(): void {

    const data = this.getFormData();

    if (!data) return;

    const subject = encodeURIComponent(data.subject);

    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.senderEmail}\n\nMessage:\n${data.message}`
    );

    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${this.email}&su=${subject}&body=${body}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

}