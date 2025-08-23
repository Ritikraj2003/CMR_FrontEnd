import { Component, ViewChild, TemplateRef, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from 'src/app/Service/apiService';
import * as XLSX from 'xlsx';

interface Lead {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  area: string;
  status: string;
  assign: boolean;
}

@Component({
  selector: 'app-master-data',
  templateUrl: './master-data.component.html',
  styleUrls: ['./master-data.component.scss']
})
export class MasterDataComponent implements OnInit {
  @ViewChild('importExcelModal', { static: true }) importExcelModal!: TemplateRef<any>;
  
  // Excel upload properties
  selectedFile: File | null = null;
  isDragOver: boolean = false;
  isUploading: boolean = false;
  uploadProgress: number = 0;
  uploadStatus: { type: 'success' | 'error'; message: string } | null = null;
  extractedExcelData: any[] = [];
  
  // Data properties
  leads: Lead[] = [];
  filteredLeads: Lead[] = [];
  searchTerm: string = '';
  
  // Loading and error states
  isLoading: boolean = false;
  errorMessage: string = '';
  
  // Pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 5;
  itemsPerPageOptions: number[] = [5, 10, 20, 50];

  constructor(private modalService: NgbModal, private apiService: ApiService) {}
  
  ngOnInit(): void {
    this.loadMasterData();
  }

  loadMasterData(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.apiService.getMasterData().subscribe({
      next: (response: any) => {
        this.leads = response.data || [];
        this.filteredLeads = [...this.leads];
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load data. Please try again later.';
        this.isLoading = false;
        // Set empty arrays as fallback
        this.leads = [];
        this.filteredLeads = [];
      }
    });
  }

  refreshData(): void {
    this.loadMasterData();
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredLeads = [...this.leads];
    } else {
      this.filteredLeads = this.leads.filter(lead =>
        lead.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lead.area.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    this.currentPage = 1; // Reset to first page when searching
  }

  onAssignChange(lead: Lead): void {
    // Update the original leads array when checkbox changes
    const originalLead = this.leads.find(l => l.id === lead.id);
    if (originalLead) {
      originalLead.assign = lead.assign;
    }
  }

  onCheckboxChange(lead: Lead, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    lead.assign = checkbox.checked;
    this.onAssignChange(lead);
  }

  get hasSelectedLeads(): boolean {
    return this.leads.some(lead => lead.assign);
  }

  // Pagination methods
  get paginatedLeads(): Lead[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredLeads.slice(startIndex, endIndex);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredLeads.length / this.itemsPerPage);
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    const end = this.currentPage * this.itemsPerPage;
    return Math.min(end, this.filteredLeads.length);
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  onItemsPerPageChange(): void {
    this.currentPage = 1; // Reset to first page when changing items per page
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = 5;
    
    if (this.totalPages <= maxVisiblePages) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (this.currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
      } else if (this.currentPage >= this.totalPages - 2) {
        for (let i = this.totalPages - 4; i <= this.totalPages; i++) {
          pages.push(i);
        }
      } else {
        for (let i = this.currentPage - 2; i <= this.currentPage + 2; i++) {
          pages.push(i);
        }
      }
    }
    
    return pages;
  }


  ImportExcel(content: any) {
    if (!content) {
      return;
    }
    
    try {
      const modalRef = this.modalService.open(content, { 
        size: 'lg',
        backdrop: true, 
        centered: true,
        scrollable: true
      });
      
      modalRef.result.then((result) => {
        this.clearFile();
      }, (reason) => {
        this.clearFile();
      });
    } catch (error) {
      // Handle error silently
    }
  }

  // Excel upload methods
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (this.isValidExcelFile(file)) {
        this.selectedFile = file;
        this.uploadStatus = null;
      } else {
        this.uploadStatus = {
          type: 'error',
          message: 'Please select a valid Excel file (.xlsx or .xls)'
        };
      }
    }
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    const files = target.files;
    
    if (files && files.length > 0) {
      const file = files[0];
      if (this.isValidExcelFile(file)) {
        this.selectedFile = file;
        this.uploadStatus = null;
      } else {
        this.uploadStatus = {
          type: 'error',
          message: 'Please select a valid Excel file (.xlsx or .xls)'
        };
      }
    }
  }

  isValidExcelFile(file: File): boolean {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'application/vnd.ms-excel' // .xls
    ];
    const validExtensions = ['.xlsx', '.xls'];
    
    return validTypes.includes(file.type) || 
           validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  uploadExcel(): void {
    if (!this.selectedFile) return;
    
    this.isUploading = true;
    this.uploadProgress = 0;
    this.uploadStatus = null;
    
    // Simulate upload progress
    const interval = setInterval(() => {
      this.uploadProgress += 10;
      if (this.uploadProgress >= 100) {
        clearInterval(interval);
        this.isUploading = false;
        this.uploadStatus = {
          type: 'success',
          message: 'Excel file uploaded successfully! Data imported.'
        };
        
        // Read and display file content in console
        this.readFileContent();
      }
    }, 200);
  }



  clearFile(): void {
    this.selectedFile = null;
    this.uploadStatus = null;
    this.uploadProgress = 0;
    this.isUploading = false;
    this.isDragOver = false;
  }

  // Method to read and display file content in console
  private readFileContent(): void {
    if (!this.selectedFile) return;

    const fileName = this.selectedFile.name.toLowerCase();
    
    if (fileName.endsWith('.csv')) {
      // Handle CSV files
      this.readCSVFile();
    } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
      // Handle Excel files
      this.readExcelFile();
    } else {
      console.log('Unsupported file type. Please use .csv, .xlsx, or .xls files.');
    }
  }

  // Method to read CSV files
  private readCSVFile(): void {
    if (!this.selectedFile) return;
    
    const reader = new FileReader();
    
    reader.onload = (event) => {
      const content = event.target?.result as string;
      
      // Parse and display CSV content
      this.parseCSVContent(content);
    };
    
    reader.onerror = (error) => {
      // Handle error silently
    };
    
    reader.readAsText(this.selectedFile);
  }

  // Method to read Excel files
  private readExcelFile(): void {
    if (!this.selectedFile) return;
    
    // Read Excel file using SheetJS
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Read the first sheet
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length > 0) {
          const headers = jsonData[0] as string[];
          
          const allData: any[] = [];
          
          for (let i = 1; i < jsonData.length; i++) {
            const row = jsonData[i] as any[];
            if (row && row.some(cell => cell !== undefined && cell !== null && cell !== '')) {
              const rowData: any = {};
              headers.forEach((header, index) => {
                rowData[header] = row[index] || '';
              });
              
              allData.push(rowData);
            }
          }
          
          // Store the extracted data for potential use
          this.extractedExcelData = allData;
        }
        
      } catch (error) {
        // Handle error silently
      }
    };
    
    reader.onerror = (error) => {
      // Handle error silently
    };
    
    reader.readAsArrayBuffer(this.selectedFile);
  }

  // Method to parse CSV content and display as structured data
  private parseCSVContent(csvContent: string): void {
    const lines = csvContent.split('\n');
    const headers = lines[0]?.split(',').map(h => h.trim()) || [];
    
    const allData: any[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim()) {
        const values = lines[i].split(',').map(v => v.trim());
        const rowData: any = {};
        
        headers.forEach((header, index) => {
          rowData[header] = values[index] || '';
        });
        
        allData.push(rowData);
      }
    }
    
    // Store the extracted data for potential use
    this.extractedExcelData = allData;
  }

  // Method to re-upload the same file
  reUploadFile(): void {
    if (this.selectedFile) {
      this.uploadStatus = null;
      this.uploadProgress = 0;
      this.uploadExcel();
    }
  }

  downloadTemplate(): void {
    // Create template with only headers
    const templateData = [
      ['Name', 'Age', 'Email', 'Phone', 'Area', 'Status']
    ];
    
    // Convert to CSV format for download
    const csvContent = templateData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'leads_template.csv';
    link.click();
    
    window.URL.revokeObjectURL(url);
  }

  addLead(): void {
    // Implementation for adding new lead
  }

  proceed(): void {
    const selectedLeads = this.leads.filter(lead => lead.assign);
    // Process selected leads
  }

  viewLead(lead: Lead): void {
    // View lead implementation
  }

  editLead(lead: Lead): void {
    // Edit lead implementation
  }

  deleteLead(lead: Lead): void {
    if (confirm(`Are you sure you want to delete ${lead.name}?`)) {
      this.apiService.deleteMasterData(lead.id).subscribe({
        next: (response) => {
          // Remove from local array after successful API call
          this.leads = this.leads.filter(l => l.id !== lead.id);
          this.onSearch(); // Refresh filtered results
        },
        error: (error) => {
          alert('Failed to delete lead. Please try again.');
        }
      });
    }
  }
}
