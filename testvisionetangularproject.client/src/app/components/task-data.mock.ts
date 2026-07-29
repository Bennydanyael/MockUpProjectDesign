import { TaskInformation } from './task-information.model';

export const TASK_DATA: TaskInformation = {
  // Task Information
  taskId: 'IN-2602004992',
  targetResponse: '09/02/2026 04:00',
  targetDate: '10/02/2026 23:59',
  engineer: 'Agung Triwibowo',
  workActivity: 'Installation',
  
  // Account Information
  account: 'Mitra Transaksi Indonesia, PT',
  noReference: 'UATAISPKPENDING',
  caseType: 'Request',
  servicePoint: 'Tangerang 1',
  woNo: 'WO-2602014317',
  woStatus: 'Done',
  noHOAsset: '-',
  engineerCode: 'Agung Triwibowo (OO00110093)',
  description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since 1966',
  
  // Merchant Information
  merchantName: 'NADA TOUR AND TRAVEL',
  merchantAddress: 'Season City Lantai LG Blok D1 No.8, Kota Jakarta Barat',
  merchantCity: 'Kota Jakarta Barat',
  contactPIC: '-',
  phone: '082727772727',
  
  // Terminal Information
  terminalType: 'EDC',
  product: 'EDC Ingenico DX-8000',
  serialNumber: 'P3B6259CJ4153',
  status: 'Install',
  notes: '-',
  
  // Thermal Supply
  productType: 'Thermal',
  productName: 'Thermal Mandiri',
  quantityStock: 145,
  quantityRequest: 2,
  assetLocation: 'Open SP',
  
  // Features
  features: [
    {
      bank: 'Bank Mandiri',
      mid: '71798477666',
      tid: '83687757',
      nominal: 'Sale',
      qr: 12,
      transactionStatus: 'Success'
    },
    {
      bank: 'BSI',
      mid: '910802891891',
      tid: '176278181',
      nominal: 'Sale',
      qr: 12,
      transactionStatus: 'Success'
    }
  ]
};
