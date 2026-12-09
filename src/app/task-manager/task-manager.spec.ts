import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  convertToParamMap
} from '@angular/router';

import { of } from 'rxjs';

import {
  MessageService,
  ConfirmationService
} from 'primeng/api';

import { provideTranslateService } from '@ngx-translate/core';

import { TaskManagerComponent } from './task-manager';


describe('TaskManagerComponent', () => {

  let component: TaskManagerComponent;

  let fixture: ComponentFixture<TaskManagerComponent>;


  // ============================================================
  // TEST SETUP
  // ============================================================

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [
        TaskManagerComponent
      ],

      providers: [

        MessageService,

        ConfirmationService,

        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en'
        }),

        {
          provide: ActivatedRoute,

          useValue: {

            paramMap: of(
              convertToParamMap({})
            )

          }
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(TaskManagerComponent);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });


  // ============================================================
  // COMPONENT INITIALIZATION
  // ============================================================

  it('should create', () => {

    expect(component).toBeTruthy();

  });

});