import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RoundSticker } from '../../shared/components/round-sticker/round-sticker';
import { Language } from '../../shared/services/language';

/** Contact section with a form that sends a message via contact.php. */
@Component({
  imports: [ReactiveFormsModule, RouterLink, RoundSticker],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  /** Angular helper to build the form. */
  private formBuilder = inject(FormBuilder);

  /** The selected language. */
  language = inject(Language);

  /** Feedback after sending: '' (nothing yet), 'sending', 'success' or 'error'. */
  status = signal('');

  /**
   * The contact form and its rules:
   * name is required, email must be valid, message needs at least 10 characters
   * and the privacy policy must be accepted.
   */
  form = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    acceptTerms: [false, Validators.requiredTrue],
  })

  /** Sends the message to contact.php, then shows success or error and clears the form on success. */
  async submit() {
    const name = this.form.value.name;
    const email = this.form.value.email;
    const message = this.form.value.message;

    this.status.set('sending');

    try {
      const response = await fetch('contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      this.form.reset();
      this.status.set('success');
    } catch (error) {
      console.error('Sending failed:', error);
      this.status.set('error');
    }
  }
}
