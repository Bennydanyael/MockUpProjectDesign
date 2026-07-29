import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { ActivatedRoute } from '@angular/router';
import { TaskService } from './task.service';

export interface TaskData {
  taskId: string;
  workActivity: string;
  targetResponse: string;
  targetDate: string;
  engineerName: string;
  engineerNameId: string;
  account: string;
  noReference: string;
  caseType: string;
  servicePoint: string;
  woNo: string;
  woStatus: string;
  noHOAsset: string;
  description: string;
  merchant: {
    name: string;
    address: string;
    city: string;
    contactPIC: string;
    phone: string;
  };
  terminals: {
    type: string;
    product: string;
    serialNumber: string;
    status: string;
    notes: string;
  };
  supply: {
    productType: string;
    productName: string;
    quantityStock: number;
    quantityRequest: number;
    assetLocation: string;
  };
  features: {
    bank: string;
    mid: string;
    tid: string;
    transactions: {
      feature: string;
      nominal: number;
      status: string;
    }[];
  }[];
}
export interface EngineerActivity {
  status: string;
  startedOn: string;
  submittedOn: string;
  completedOn: string;
  engineerName: string;
  engineerId: string;
  activityType: string;
  duration: string;
}
export interface EDCCondition {
  kondisiEDC: string;
  detailKerusakan: string;
  healthyCheckEDC: string;
  apakahBenarEDCRusak: string;
  problemEDCLapangan: string;
  subOtherProblem: string[];
  apakahButuhPergantianEDC: string;
  base: string;
  edcActiveBertransaksi: string;
  adaptorEDC: string;
  problemNonTeknis: string[];
  subProblemNonTeknis: string;
  stickerProfileEDC: string;
  kondisiStikerEDC: string;
  adaStickerTelp: string;
  materiPromo: string;
  subMateriPromo: string;
  pembersihanEDC: string;
  bukuPanduan: string;
  tipeKomunikasi: string;
  kondisiJaringan: {
    directLine: string;
    gprs: string;
    wifi: string;
    lan: string;
  };
  cellularOperator: string;
  typeSignal: string;
  barSignal: number;
  transaksiDiAreaKasir: string;
  alasanTransaksiTidakDiKasir: string;
  settlement: string;
  versiAplikasiEDC: string;
  durasiKoneksi: string;
  kelengkapanEDC: string[];
}
export interface InfoMerchant {
  merchantInfo: {
    kepuasanMerchant: string;
    permintaanMerchant: string;
    adaEDCBankLain: string;
    listEDC: string;
    typeEDCAndroid: string;
    listEDCStatusOn: string;
    priorityEDC: string;
  };
  jamOperasional: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  formIndikasiGesekTunai: {
    indikasiGesekTunai: string,
    detailKondisiMerchant: string;
    tanggal: string;
    alamat: string;
    kelayakanEDC: string;
    stockThermalSaatIni: number;
    thermal: number;
  };
}
export interface Training {
  trainingMaterial: TrainingItem[];
  kelengkapanEDC: TrainingItem[];
  materialPromo: TrainingItem[];
  daftarKasir: Kasir[];
}

export interface TrainingItem {
  name: string;
  checked: boolean;
}

export interface Kasir {
  name: string;
  phone: string;
  email: string;
}
export class RemarksComponent {

}

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.css']
})
export class TaskDetailComponent implements OnInit {
  taskData: TaskData | null = null;
  engineerActivity: EngineerActivity | null = null;
  edcCondition: EDCCondition | null = null;
  infoMerchant: InfoMerchant | null = null;
  trainingData: Training | null = null;
  kasir: Kasir | null = null;
  activeTab: string = 'taskInfo';
  loading = true;
  taskId: string = '';
  remarkText: string = '';

  constructor(private route: ActivatedRoute, private taskService: TaskService) {}

  ngOnInit(): void {

    this.route.params.subscribe(params => {
      this.taskId = params['id'] || 'IN-2602004992';
      this.loadTaskData();
    });

    this.taskData = {
      taskId: 'IN-2602004992',
      workActivity: 'Installation',
      targetResponse: '09/02/2026 04:00',
      targetDate: '10/02/2026 23:59',
      engineerName: 'Agung Triwibowo',
      engineerNameId: 'Agung Triwibowo (OO00110093)',
      account: 'Mitra Transaksi Indonesia, PT',
      noReference: 'UATAISPKPENDING',
      caseType: 'Request',
      servicePoint: 'Tangerang 1',
      woNo: 'WO-2602014317',
      woStatus: 'Done',
      noHOAsset: '-',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since 1966',
      merchant: {
        name: 'NADA TOUR AND TRAVEL',
        address: 'Season City Lantai LG Blok D1 No.8, Kota Jakarta Barat',
        city: 'Kota Jakarta Barat',
        contactPIC: '-',
        phone: '082727772727',
      },
      terminals: {
        type: 'EDC',
        product: 'EDC Ingenico DX-8000',
        serialNumber: 'P3B6259CJ4153',
        status: 'Install',
        notes: '-'
      },
      supply: {
        productType: 'Thermal',
        productName: 'Thermal Mandiri',
        quantityStock: 145,
        quantityRequest: 2,
        assetLocation: 'Open SP'
      },
      features: [{
        bank: 'Bank Mandiri',
        mid: '71798477666',
        tid: '83687757',
        transactions: [
          { feature: 'Sale1', nominal: 12, status: 'Success' },
          { feature: 'QR', nominal: 12, status: 'Success' }
        ]
      }, {
        bank: 'BSI',
        mid: '910802891891',
        tid: '176278181',
        transactions: [
          { feature: 'Sale2', nominal: 12, status: 'Success' }
        ]
      }]
    };
    this.engineerActivity = {
      status: 'Completed',
      startedOn: '05/03/2026 10:52',
      submittedOn: '05/03/2026 13:31',
      completedOn: '05/03/2026 18:44',
      engineerName: 'Agung Triwibowo',
      engineerId: 'OO00110093',
      activityType: 'Installation',
      duration: '7 hours 52 minutes'
    };
    this.edcCondition = {
      kondisiEDC: 'Baik',
      detailKerusakan: 'Adaptor Problem',
      healthyCheckEDC: 'Kondisi EDC Baik',
      apakahBenarEDCRusak: 'No',
      problemEDCLapangan: 'Tidak ada problem',
      subOtherProblem: ['Disimpan', 'Modern Lemah', 'Listrik Problem'],
      apakahButuhPergantianEDC: 'Yes',
      base: 'Baik',
      edcActiveBertransaksi: 'Yes',
      adaptorEDC: 'Baik',
      problemNonTeknis: ['Tidak ada Problem', 'Listrik Problem'],
      subProblemNonTeknis: 'Backup',
      stickerProfileEDC: 'Bank Mandiri',
      kondisiStikerEDC: 'Baik',
      adaStickerTelp: 'Yes',
      materiPromo: 'Tidak ada',
      subMateriPromo: 'Sticker Logo',
      pembersihanEDC: 'Dibersihkan',
      bukuPanduan: 'Baik',
      tipeKomunikasi: 'GPRS',
      kondisiJaringan: {
        directLine: 'Tidak ada problem',
        gprs: 'Tidak ada problem',
        wifi: 'Tidak ada problem',
        lan: 'Tidak ada problem'
      },
      cellularOperator: 'Telkomsel',
      typeSignal: '5G',
      barSignal: 4,
      transaksiDiAreaKasir: 'Ya',
      alasanTransaksiTidakDiKasir: 'Sakit',
      settlement: 'Ya',
      versiAplikasiEDC: '1.7',
      durasiKoneksi: '-',
      kelengkapanEDC: ['Baterai']
    };
    this.infoMerchant = {
       merchantInfo: {
         kepuasanMerchant: "Puas",
    permintaanMerchant: 'Tidak Ada',
    adaEDCBankLain: 'Ya',
    listEDC: 'Bank BCA, Bank Mandiri',
    typeEDCAndroid: '-',
    listEDCStatusOn: '-',
    priorityEDC: 'Ya'
  },
  jamOperasional: {
    monday: '08:00:00 - 20:00:00',
    tuesday: '08:00:00 - 20:00:00',
    wednesday: '08:00:00 - 20:00:00',
    thursday: '08:00:00 - 20:00:00',
    friday: '08:00:00 - 20:00:00',
    saturday: '08:00:00 - 20:00:00',
    sunday: '08:00:00 - 20:00:00'
  },
  formIndikasiGesekTunai: {
    indikasiGesekTunai: 'Tidak Terindikasi',
    detailKondisiMerchant: 'Merchant beroperasi Normal',
    tanggal: '-',
    alamat: '-',
    kelayakanEDC: 'Layak',
    stockThermalSaatIni: 3,
    thermal: 3
  }};
  this.trainingData ={
    trainingMaterial: [
    { name: 'Fraud Awareness', checked: false },
    { name: 'Sale/Void/Settlement/Logon', checked: false },
    { name: 'Installment', checked: false },
    { name: 'Audit Report', checked: false },
    { name: 'Top Up', checked: false },
    { name: 'Redeem Point', checked: false },
    { name: 'Cardver/Pre Auth/Offline', checked: false },
    { name: 'Manual Key In', checked: false },
    { name: 'Tips and Adjust', checked: false },
    { name: 'Mini ATM', checked: false },
    { name: 'Fare & Non Fare', checked: false },
    { name: 'DCC/Download BIN', checked: false },
    { name: 'Pengenalan Perangkat EDC', checked: false },
    { name: 'First Level Maintenance', checked: false },
    { name: 'Penyimpanan Struk Transaksi', checked: false }
  ],
  kelengkapanEDC: [
    { name: 'Tutup Baterai', checked: false },
    { name: 'Baterai', checked: false },
    { name: 'Adaptor EDC', checked: false },
    { name: 'Kabel ECR', checked: false },
    { name: 'Kabel LAN', checked: false },
    { name: 'Kabel Line Telepon', checked: false },
    { name: 'Magic Box', checked: false },
    { name: 'Panduan Transaksi', checked: false },
    { name: 'Pin Cover', checked: false }
  ],
  materialPromo: [
    { name: 'Player', checked: false },
    { name: 'Tendcard', checked: false },
    { name: 'Card Holder', checked: false },
    { name: 'Pen Holder', checked: false },
    { name: 'Bill Holder', checked: false },
    { name: 'Sign Pad', checked: false },
    { name: 'Pen', checked: false },
    { name: 'Acrylic Open Close', checked: false },
    { name: 'Sticker logo', checked: false },
    { name: 'Banner', checked: false }
  ],
  daftarKasir: [
    {
      name: 'Caesar',
      phone: '081797917172',
      email: 'caesar816171@yopmail.com'
    },
    {
      name: 'Caesar',
      phone: '081797917172',
      email: 'caesar816171@yopmail.com'
    }
  ]};


    this.loading = false;
  }
  loadTaskData(): void {
    console.log('Loading task:', this.taskId);
  }
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
  closeRemarks(): void {
    this.remarkText = '';
    console.log('Remarks closed');
  }
}

