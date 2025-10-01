import { Component, OnInit } from '@angular/core';
import { ApiCallService } from '../../services/api-call.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-engagement',
  standalone: false,
  templateUrl: './engagement.component.html',
  styleUrl: './engagement.component.scss'
})
export class EngagementComponent implements OnInit {

  user: any;
  engagement: any;

  constructor(
    private apiCallService: ApiCallService,
    private route: ActivatedRoute
  ) {
  }

  ngOnInit(): void {
    const queryParams = this.route.snapshot.queryParams;
    const userId = queryParams['userId'];
    const engageId = queryParams['engageId'];
    this.apiCallService.getUsersData().subscribe({
      next: (res) => {
        this.user = res.find((x: any) => x.id == userId);
        this.engagement = this.user?.engagements.find((x: any) => x.id == engageId);
      },
    });
  }
}
