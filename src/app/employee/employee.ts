import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Interface for Employee
interface Employee {
    name: string;
    email: string;
    address: string;
    phone: string;
    gender: string;
    hobbies: string;
    designation: string;
}

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css']
})
export class EmployeeComponent implements OnInit {
    employees: Employee[] = [];
    editingIndex: number = -1;
    successMessage: string = '';
    errorMessage: string = '';
    fieldErrors: Partial<Record<keyof Employee, string>> = {};
    
    formData: Employee = {
        name: '',
        email: '',
        address: '',
        phone: '',
        gender: '',
        hobbies: '',
        designation: ''
    };

    genderOptions = ['Male', 'Female'];
    hobbyOptions = ['Reading', 'Sports', 'Crafting', 'Photography', 'Gardening'];
    designationOptions = [
        'Developer',
        'Manager',
        'Intern / Trainee',
        'Junior Developer',
        'Software Engineer',
        'Frontend Developer',
        'Backend Developer'
    ];

    ngOnInit() {
        if (typeof window !== 'undefined' && window.sessionStorage) {
            // Clear the previous session data on each refresh
            window.sessionStorage.removeItem('employees');
        }
        this.loadFromSessionStorage();
    }

    // Load employees from session storage (browser-only)
    loadFromSessionStorage() {
        if (typeof window === 'undefined' || !window.sessionStorage) {
            this.employees = [];
            return;
        }

        const data = window.sessionStorage.getItem('employees');
        this.employees = data ? JSON.parse(data) : [];
    }

    // Save employees to session storage (browser-only)
    saveToSessionStorage() {
        if (typeof window === 'undefined' || !window.sessionStorage) {
            return;
        }

        window.sessionStorage.setItem('employees', JSON.stringify(this.employees));
    }

    // Validate form data
    validate(): boolean {
        this.errorMessage = '';
        this.fieldErrors = {};

        // Validate Name
        if (!this.formData.name || this.formData.name.trim() === '') {
            this.fieldErrors.name = 'Name is required';
            return false;
        }
        if (this.formData.name.length < 3) {
            this.fieldErrors.name = 'Name must be at least 3 characters';
            return false;
        }

        // Validate Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.formData.email || !emailPattern.test(this.formData.email)) {
            this.fieldErrors.email = 'Valid email is required';
            return false;
        }

        // Validate Phone (10 digits)
        const phonePattern = /^[0-9]{10}$/;
        if (!this.formData.phone || !phonePattern.test(this.formData.phone)) {
            this.fieldErrors.phone = 'Phone must be 10 digits';
            return false;
        }

        // Validate Address
        if (!this.formData.address || this.formData.address.trim() === '') {
            this.fieldErrors.address = 'Address is required';
            return false;
        }

        // Validate Gender
        if (!this.formData.gender) {
            this.fieldErrors.gender = 'Gender is required';
            return false;
        }

        // Validate Hobbies
        if (!this.formData.hobbies || this.formData.hobbies.trim() === '') {
            this.fieldErrors.hobbies = 'At least one hobby must be selected';
            return false;
        }

        // Validate Designation
        if (!this.formData.designation) {
            this.fieldErrors.designation = 'Designation is required';
            return false;
        }

        return true;
    }

    // Read form data
    readFormData(): Employee {
        return {
            name: this.formData.name.trim(),
            email: this.formData.email.trim(),
            address: this.formData.address.trim(),
            phone: this.formData.phone.trim(),
            gender: this.formData.gender,
            hobbies: this.formData.hobbies,
            designation: this.formData.designation
        };
    }

    // Handle form submission
    onFormSubmit() {
        if (this.validate()) {
            const formData = this.readFormData();

            if (this.editingIndex === -1) {
                // Add new employee
                this.employees.push(formData);
                this.successMessage = 'Employee added successfully!';
            } else {
                // Update existing employee
                this.employees[this.editingIndex] = formData;
                this.successMessage = 'Employee updated successfully!';
                this.editingIndex = -1;
            }

            this.saveToSessionStorage();
            this.resetForm();
            this.successMessage = 'Employee ' + (this.editingIndex === -1 ? 'added' : 'updated') + ' successfully!';
            this.clearMessages();
        }
    }

    // Reset form
    resetForm() {
        this.formData = {
            name: '',
            email: '',
            address: '',
            phone: '',
            gender: '',
            hobbies: '',
            designation: ''
        };
        this.editingIndex = -1;
        this.errorMessage = '';
    }

    // Edit employee
    editEmployee(index: number) {
        this.editingIndex = index;
        this.formData = JSON.parse(JSON.stringify(this.employees[index]));
        window.scrollTo(0, 0);
    }

    // Delete employee
    deleteEmployee(index: number) {
        if (confirm('Are you sure you want to delete this employee?')) {
            this.employees.splice(index, 1);
            this.saveToSessionStorage();
            this.successMessage = 'Employee deleted successfully!';
            this.clearMessages();
        }
    }

    // Get selected hobbies display
    getSelectedHobbies(hobbyString: string): string[] {
        return hobbyString ? hobbyString.split(', ') : [];
    }

    // Handle hobby selection
    onHobbyChange(hobby: string, event: any) {
        const isChecked = event.target.checked;
        let hobbies = this.formData.hobbies ? this.formData.hobbies.split(', ').filter(h => h) : [];

        if (isChecked) {
            if (!hobbies.includes(hobby)) {
                hobbies.push(hobby);
            }
        } else {
            hobbies = hobbies.filter(h => h !== hobby);
        }

        this.formData.hobbies = hobbies.join(', ');
    }

    // Check if hobby is selected
    isHobbySelected(hobby: string): boolean {
        return this.formData.hobbies.includes(hobby);
    }

    // Clear success messages
    clearMessages() {
        setTimeout(() => {
            this.successMessage = '';
        }, 3000);
    }

    // Get button text based on edit mode
    getButtonText(): string {
        return this.editingIndex === -1 ? 'Submit' : 'Update';
    }
}