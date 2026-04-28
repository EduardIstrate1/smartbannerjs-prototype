import { Component, OnInit } from '@angular/core';
import 'smartbanner.js/dist/smartbanner.min.js';

@Component({
  selector: 'app-root',
  styleUrl: 'app.scss',
  template: `
    <h1>SmartBanner.js Prototype</h1>
    <p>This only initializes if the user is eligible.</p>
  `,
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    const eligibleUser = true; // replace with your real targeting logic

    if (!eligibleUser) {
      return;
    }

    this.addMeta('smartbanner:title', 'YouTube');
    this.addMeta('smartbanner:author', 'Google LLC');
    this.addMeta('smartbanner:price', 'FREE');
    this.addMeta('smartbanner:price-suffix-apple', ' - On the App Store');
    this.addMeta('smartbanner:price-suffix-google', ' - In Google Play');
    this.addMeta('smartbanner:icon-apple', 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg');
    this.addMeta('smartbanner:icon-google', 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg');
    this.addMeta('smartbanner:button', 'VIEW');
    this.addMeta('smartbanner:button-url-apple', 'https://apps.apple.com/app/youtube/id544007664');
    this.addMeta('smartbanner:button-url-google', 'https://play.google.com/store/apps/details?id=com.google.android.youtube');
    this.addMeta('smartbanner:enabled-platforms', 'android,ios');
    this.addMeta('smartbanner:close-label', 'Close');
  }

  private addMeta(name: string, content: string): void {
    let tag = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;

    if (!tag) {
      tag = document.createElement('meta');
      tag.name = name;
      document.head.appendChild(tag);
    }

    tag.content = content;
  }
}