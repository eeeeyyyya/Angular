import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Suggestion } from '../../models/suggestion';
import { MOCK_SUGGESTIONS } from '../../data/mock-suggestions';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css'],
})
export class ListSuggestionComponent {
  search = '';
  favorites: Suggestion[] = [];

  suggestions: Suggestion[] = MOCK_SUGGESTIONS.map((item) => ({ ...item }));

  like(suggestion: Suggestion): void {
    suggestion.likes += 1;
  }

  addToFavorites(suggestion: Suggestion): void {
    const exists = this.favorites.find((fav) => fav.id === suggestion.id);
    if (!exists) {
      this.favorites.push(suggestion);
    }
  }

  get filteredSuggestions(): Suggestion[] {
    const query = this.search.trim().toLowerCase();

    if (!query) {
      return this.suggestions;
    }

    return this.suggestions.filter((suggestion) => {
      const inTitle = suggestion.title.toLowerCase().includes(query);
      const inCategory = suggestion.category.toLowerCase().includes(query);
      return inTitle || inCategory;
    });
  }
}

