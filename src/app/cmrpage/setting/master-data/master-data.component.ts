import { Component } from '@angular/core';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: string;
  createdDate: string;
  assign: boolean;
}

@Component({
  selector: 'app-master-data',
  templateUrl: './master-data.component.html',
  styleUrls: ['./master-data.component.scss']
})
export class MasterDataComponent {
  leads: Lead[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '+1-555-0123', company: 'Tech Corp', status: 'Active', createdDate: '2024-01-15', assign: false },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '+1-555-0124', company: 'Innovation Inc', status: 'Pending', createdDate: '2024-01-16', assign: false },
    { id: 3, name: 'Mike Johnson', email: 'mike.johnson@example.com', phone: '+1-555-0125', company: 'Global Solutions', status: 'Active', createdDate: '2024-01-17', assign: false },
    { id: 4, name: 'Sarah Wilson', email: 'sarah.wilson@example.com', phone: '+1-555-0126', company: 'Future Tech', status: 'Inactive', createdDate: '2024-01-18', assign: false },
    { id: 5, name: 'David Brown', email: 'david.brown@example.com', phone: '+1-555-0127', company: 'Digital Dynamics', status: 'Active', createdDate: '2024-01-19', assign: false },
    { id: 6, name: 'Emily Davis', email: 'emily.davis@example.com', phone: '+1-555-0128', company: 'Tech Solutions', status: 'Active', createdDate: '2024-01-20', assign: false },
    { id: 7, name: 'Robert Wilson', email: 'robert.wilson@example.com', phone: '+1-555-0129', company: 'Innovation Labs', status: 'Pending', createdDate: '2024-01-21', assign: false },
    { id: 8, name: 'Lisa Anderson', email: 'lisa.anderson@example.com', phone: '+1-555-0130', company: 'Global Tech', status: 'Active', createdDate: '2024-01-22', assign: false },
    { id: 9, name: 'James Taylor', email: 'james.taylor@example.com', phone: '+1-555-0131', company: 'Future Solutions', status: 'Inactive', createdDate: '2024-01-23', assign: false },
    { id: 10, name: 'Maria Garcia', email: 'maria.garcia@example.com', phone: '+1-555-0132', company: 'Digital Tech', status: 'Active', createdDate: '2024-01-24', assign: false },
    { id: 11, name: 'Thomas Martinez', email: 'thomas.martinez@example.com', phone: '+1-555-0133', company: 'Tech Innovations', status: 'Pending', createdDate: '2024-01-25', assign: false },
    { id: 12, name: 'Jennifer Lee', email: 'jennifer.lee@example.com', phone: '+1-555-0134', company: 'Global Innovations', status: 'Active', createdDate: '2024-01-26', assign: false }
  ];

  filteredLeads: Lead[] = [...this.leads];
  searchTerm: string = '';
  
  // Pagination properties
  currentPage: number = 1;
  itemsPerPage: number = 5;
  itemsPerPageOptions: number[] = [5, 10, 20, 50];

  constructor() { }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredLeads = [...this.leads];
    } else {
      this.filteredLeads = this.leads.filter(lead =>
        lead.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lead.company.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    this.currentPage = 1; // Reset to first page when searching
  }

  onAssignChange(lead: Lead): void {
    // Update the original leads array when checkbox changes
    const originalLead = this.leads.find(l => l.id === lead.id);
    if (originalLead) {
      originalLead.assign = originalLead.assign;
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

  exportData(): void {
    // Implementation for export functionality
    console.log('Exporting data...');
  }

  addLead(): void {
    // Implementation for adding new lead
    console.log('Adding new lead...');
  }

  proceed(): void {
    const selectedLeads = this.leads.filter(lead => lead.assign);
    console.log('Proceeding with selected leads:', selectedLeads);
    console.log('Selected lead IDs:', selectedLeads.map(lead => lead.id));
    console.log('Selected lead names:', selectedLeads.map(lead => lead.name));
  }

  viewLead(lead: Lead): void {
    console.log('Viewing lead:', lead);
  }

  editLead(lead: Lead): void {
    console.log('Editing lead:', lead);
  }

  deleteLead(lead: Lead): void {
    if (confirm(`Are you sure you want to delete ${lead.name}?`)) {
      this.leads = this.leads.filter(l => l.id !== lead.id);
      this.onSearch(); // Refresh filtered results
    }
  }
}
