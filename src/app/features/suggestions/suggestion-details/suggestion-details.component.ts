import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { MOCK_SUGGESTIONS } from '../../../data/mock-suggestions';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css'],
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion?: Suggestion;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : undefined;

    if (id) {
      this.suggestion = MOCK_SUGGESTIONS.find((item) => item.id === id);
    }
  }

  backToList(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}

