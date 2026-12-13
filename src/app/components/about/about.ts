import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeDataService } from '../../services/resume-data.service';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  private readonly resumeData = inject(ResumeDataService);
  readonly profile = this.resumeData.profile;
  readonly firstName = this.resumeData.firstName;
  readonly about = this.resumeData.about;
  readonly stats = this.resumeData.stats;
  readonly summary = this.resumeData.summary;
}
