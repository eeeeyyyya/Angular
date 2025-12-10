import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionsShellComponent } from './suggestions-shell.component';
import { SuggestionsListComponent } from './suggestions-list/suggestions-list.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';

@NgModule({
  declarations: [SuggestionsShellComponent, SuggestionsListComponent, SuggestionDetailsComponent],
  imports: [CommonModule, SuggestionsRoutingModule],
})
export class SuggestionsModule {}

