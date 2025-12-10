import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { MOCK_SUGGESTIONS } from '../../../data/mock-suggestions';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html',
  styleUrls: ['./suggestions-list.component.css'],
})
export class SuggestionsListComponent {
  suggestions: Suggestion[] = MOCK_SUGGESTIONS.map((item) => ({ ...item }));

  constructor(private router: Router, private route: ActivatedRoute) {}

  goToDetails(id: number): void {
    this.router.navigate([id], { relativeTo: this.route });
  }
}

