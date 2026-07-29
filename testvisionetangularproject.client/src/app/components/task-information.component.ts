import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskInformation } from './task-information.model';
import { TASK_DATA } from './task-data.mock';

@Component({
  selector: 'app-task-information',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-container">
      <div class="header-container">
        <!-- Top Bar -->
        <div class="top-bar">
          <div class="left-section">
            <button class="close-btn">✕</button>
            <h1 class="title">Task Informion</h1>
          </div>
          <div class="right-section">
            <span class="task-id">Detail Task : {{ data.taskId }}</span>
          </div>
        </div>

        <!-- Navigation Menu - Tabs -->
        <div class="nav-menu">
          <span class="nav-item active">Task Information</span>
          <span class="nav-item">Engineer Report</span>
          <span class="nav-item">Captures</span>
          <span class="nav-item">Location</span>
          <span class="nav-item download">Download PDF</span>
        </div>

        <!-- Info Cards -->
        <div class="info-cards">
          <div class="info-card">
            <label>Target Respon</label>
            <span>{{ data.targetResponse }}</span>
          </div>
          <div class="info-card">
            <label>Target Date</label>
            <span>{{ data.targetDate }}</span>
          </div>
          <div class="info-card">
            <label>Engineer</label>
            <span>{{ data.engineer }}</span>
          </div>
          <div class="info-card">
            <label>Work Activity</label>
            <span>{{ data.workActivity }}</span>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="section-header">
          <h3>Account Information</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>Account</label>
            <span>{{ data.account }}</span>
          </div>
          <div class="info-item">
            <label>No. Reference</label>
            <span>{{ data.noReference }}</span>
          </div>
          <div class="info-item">
            <label>Case Type</label>
            <span>{{ data.caseType }}</span>
          </div>
          <div class="info-item">
            <label>Service Point</label>
            <span>{{ data.servicePoint }}</span>
          </div>
          <div class="info-item">
            <label>WO No</label>
            <span>{{ data.woNo }}</span>
          </div>
          <div class="info-item">
            <label>WO Status</label>
            <span class="status-done">{{ data.woStatus }}</span>
          </div>
          <div class="info-item">
            <label>No. HO Asset ke Gudang SP</label>
            <span>{{ data.noHOAsset }}</span>
          </div>
          <div class="info-item">
            <label>Engineer</label>
            <span>{{ data.engineerCode }}</span>
          </div>
        </div>
        <div class="description">
          <label>Description</label>
          <p>{{ data.description }}</p>
        </div>
      </div>

      <!-- ===== MERCHANT INFORMATION ===== -->
      <div class="section">
        <div class="section-header">
          <h3>Data Merchant</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>Name</label>
            <span>{{ data.merchantName }}</span>
          </div>
          <div class="info-item">
            <label>Address</label>
            <span>{{ data.merchantAddress }}</span>
          </div>
          <div class="info-item">
            <label>City</label>
            <span>{{ data.merchantCity }}</span>
          </div>
          <div class="info-item">
            <label>Contact PIC</label>
            <span>{{ data.contactPIC }}</span>
          </div>
          <div class="info-item">
            <label>Phone</label>
            <span>{{ data.phone }}</span>
          </div>
        </div>
      </div>

      <!-- ===== DATA TERMINAL ===== -->
      <div class="section">
        <div class="section-header">
          <h3>Data Terminal</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>Type</label>
            <span>{{ data.terminalType }}</span>
          </div>
          <div class="info-item">
            <label>Product</label>
            <span>{{ data.product }}</span>
          </div>
          <div class="info-item">
            <label>Serial Number</label>
            <span>{{ data.serialNumber }}</span>
          </div>
          <div class="info-item">
            <label>Status</label>
            <span class="status-install">{{ data.status }}</span>
          </div>
          <div class="info-item">
            <label>Notes</label>
            <span>{{ data.notes }}</span>
          </div>
        </div>
      </div>

      <!-- ===== SUPPLY THERMAL ===== -->
      <div class="section">
        <div class="section-header">
          <h3>Supply Thermal</h3>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>Product Type</label>
            <span>{{ data.productType }}</span>
          </div>
          <div class="info-item">
            <label>Product Name</label>
            <span>{{ data.productName }}</span>
          </div>
          <div class="info-item">
            <label>Quantity Stock</label>
            <span>{{ data.quantityStock }}</span>
          </div>
          <div class="info-item">
            <label>Quantity Request</label>
            <span>{{ data.quantityRequest }}</span>
          </div>
          <div class="info-item">
            <label>Asset Location</label>
            <span>{{ data.assetLocation }}</span>
          </div>
        </div>
      </div>

      <!-- ===== FEATURES (Loop Data) ===== -->
      <div class="section" *ngFor="let feature of data.features; let i = index">
        <div class="feature-header">
          <span class="feature-badge">Feature {{ i + 1 }}</span>
        </div>
        <div class="info-grid feature-grid">
          <div class="info-item">
            <label>Bank</label>
            <span>{{ feature.bank }}</span>
          </div>
          <div class="info-item">
            <label>MID</label>
            <span>{{ feature.mid }}</span>
          </div>
          <div class="info-item">
            <label>TID</label>
            <span>{{ feature.tid }}</span>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-item">
            <label>Nominal</label>
            <span>{{ feature.nominal }}</span>
          </div>
          <div class="info-item">
            <label>QR</label>
            <span>{{ feature.qr }}</span>
          </div>
          <div class="info-item transaction-success">
            <label>Transaction Status</label>
            <span>{{ feature.transactionStatus }}</span>
          </div>
        </div>
      </div>

      <!-- ===== FOOTER ===== -->
      <div class="task-footer">
        <button class="close-btn-bottom">Close</button>
      </div>
    </div>
  `,
  styleUrls: ['./task-information.component.css']
})
export class TaskInformationComponent implements OnInit {
  data!: TaskInformation;

  ngOnInit(): void {
    this.data = TASK_DATA;
  }
}
