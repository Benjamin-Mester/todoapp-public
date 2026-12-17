import { Component, computed, input, output, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { calculateTaskDashboard, type DashboardFilter } from './task-dashboard-stats';
import type { TaskInterface } from '../task.model';

@Component({
  selector: 'app-task-dashboard',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './task-dashboard.html',
  styleUrl: './task-dashboard.css'
})
export class TaskDashboard {
  readonly tasks = input.required<readonly TaskInterface[]>();
  readonly locale = input('en');
  readonly today = input.required<Date>();
  readonly disabled = input(false);
  readonly activeFilter = input<DashboardFilter | null>(null);
  readonly filterSelected = output<DashboardFilter>();

  readonly expanded = signal(true);
  readonly stats = computed(() => calculateTaskDashboard(this.tasks(), this.today()));

  readonly completionLabel = computed(() =>
    new Intl.NumberFormat(this.locale(), {
      style: 'percent',
      maximumFractionDigits: 1
    }).format(this.stats().completionRate)
  );

  readonly cards = computed(() => {
    const stats = this.stats();
    return [
      { filter: 'all', label: 'DASHBOARD.TOTAL', icon: 'pi pi-list', count: stats.total },
      { filter: 'pending', label: 'STATUS.pending', icon: 'pi pi-clock', count: stats.pending },
      { filter: 'in-progress', label: 'STATUS.in_progress', icon: 'pi pi-spinner', count: stats.inProgress },
      { filter: 'completed', label: 'STATUS.completed', icon: 'pi pi-check-circle', count: stats.completed },
      { filter: 'overdue', label: 'DASHBOARD.OVERDUE', icon: 'pi pi-calendar-times', count: stats.overdue },
      { filter: 'today', label: 'FILTER.TODAY', icon: 'pi pi-calendar', count: stats.today }
    ] satisfies { filter: DashboardFilter; label: string; icon: string; count: number }[];
  });

  toggleExpanded(): void {
    this.expanded.update(value => !value);
  }

  selectFilter(filter: DashboardFilter): void {
    if (!this.disabled()) {
      this.filterSelected.emit(filter);
    }
  }
}
