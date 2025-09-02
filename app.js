// Ice Fishing Extravaganza Registration App
class RegistrationApp {
    constructor() {
        this.registrations = [];
        this.maxCapacity = 30;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateParticipantCount();
        this.displayRegistrations();
    }

    bindEvents() {
        const form = document.getElementById('registrationForm');
        form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Hide success message when user starts typing again
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.hideSuccessMessage();
            });
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Check capacity limit
        if (this.registrations.length >= this.maxCapacity) {
            alert('Sorry, registration is full! We have reached the maximum capacity of 30 participants.');
            return;
        }
        
        if (this.validateForm()) {
            const formData = this.collectFormData();
            this.addRegistration(formData);
            this.showSuccessMessage();
            this.resetForm();
            this.updateParticipantCount();
            this.displayRegistrations();
        }
    }

    validateForm() {
        let isValid = true;
        
        // Clear previous errors
        this.clearErrors();

        // Check required fields
        const requiredFields = [
            { id: 'fullName', name: 'Full Name' },
            { id: 'phoneNumber', name: 'Phone Number' },
            { id: 'email', name: 'Email Address' },
            { id: 'emergencyName', name: 'Emergency Contact Name' },
            { id: 'emergencyPhone', name: 'Emergency Contact Phone' }
        ];

        requiredFields.forEach(field => {
            const element = document.getElementById(field.id);
            if (!element.value.trim()) {
                this.showFieldError(element, `${field.name} is required.`);
                isValid = false;
            }
        });

        // Validate email format
        const emailField = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailField.value.trim() && !emailRegex.test(emailField.value.trim())) {
            this.showFieldError(emailField, 'Please enter a valid email address.');
            isValid = false;
        }

        // Check that at least one activity is selected
        const activities = document.querySelectorAll('input[name="activities"]:checked');
        if (activities.length === 0) {
            document.getElementById('activitiesError').classList.remove('hidden');
            isValid = false;
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.style.borderColor = 'var(--color-error)';
        
        // Create or update error message
        let errorDiv = field.parentNode.querySelector('.field-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'field-error error-message';
            field.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }

    clearErrors() {
        // Clear field-specific errors
        const errorMessages = document.querySelectorAll('.field-error');
        errorMessages.forEach(error => error.remove());

        // Reset field borders
        const fields = document.querySelectorAll('.form-control');
        fields.forEach(field => {
            field.style.borderColor = '';
        });

        // Hide activities error
        document.getElementById('activitiesError').classList.add('hidden');
    }

    collectFormData() {
        // Collect selected activities
        const activities = [];
        document.querySelectorAll('input[name="activities"]:checked').forEach(checkbox => {
            activities.push(checkbox.value);
        });

        // Collect equipment options
        const equipment = [];
        document.querySelectorAll('input[name="equipment"]:checked').forEach(checkbox => {
            equipment.push(checkbox.value);
        });

        // Get form field values
        const fullName = document.getElementById('fullName').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const email = document.getElementById('email').value.trim();
        const emergencyName = document.getElementById('emergencyName').value.trim();
        const emergencyPhone = document.getElementById('emergencyPhone').value.trim();
        const willDrive = document.getElementById('willDrive').checked;
        const dietaryRestrictions = document.getElementById('dietaryRestrictions').value.trim();
        const comments = document.getElementById('comments').value.trim();

        return {
            fullName,
            phoneNumber,
            email,
            emergencyName,
            emergencyPhone,
            activities,
            willDrive,
            equipment,
            dietaryRestrictions,
            comments,
            registrationDate: new Date().toLocaleDateString()
        };
    }

    addRegistration(data) {
        this.registrations.push(data);
    }

    showSuccessMessage() {
        document.getElementById('successMessage').classList.remove('hidden');
        // Scroll to success message
        document.getElementById('successMessage').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }

    hideSuccessMessage() {
        document.getElementById('successMessage').classList.add('hidden');
    }

    resetForm() {
        document.getElementById('registrationForm').reset();
        this.clearErrors();
    }

    updateParticipantCount() {
        const countElement = document.getElementById('participantCount');
        countElement.textContent = this.registrations.length;
        
        // Update participant count section styling based on capacity
        const participantCountSection = document.querySelector('.participant-count');
        if (this.registrations.length >= this.maxCapacity) {
            participantCountSection.style.background = 'var(--color-error)';
            participantCountSection.style.color = 'var(--color-white)';
        } else if (this.registrations.length >= this.maxCapacity * 0.8) {
            participantCountSection.style.background = 'var(--color-warning)';
            participantCountSection.style.color = 'var(--color-white)';
        } else {
            participantCountSection.style.background = 'var(--color-bg-3)';
            participantCountSection.style.color = '';
        }
    }

    displayRegistrations() {
        const container = document.getElementById('registrationsContainer');
        
        if (this.registrations.length === 0) {
            container.innerHTML = '<p class="no-registrations">No registrations yet. Be the first to sign up!</p>';
            return;
        }

        const registrationsHTML = this.registrations.map((registration, index) => {
            return this.createRegistrationCard(registration, index + 1);
        }).join('');

        container.innerHTML = registrationsHTML;
    }

    createRegistrationCard(registration, number) {
        const activitiesTags = registration.activities.map(activity => 
            `<span class="activity-tag">${activity}</span>`
        ).join('');

        const driverStatusClass = registration.willDrive ? 'yes' : 'no';
        const driverStatusText = registration.willDrive ? '✅ Yes' : '❌ No';

        // Organize equipment by category for better display
        const fishingGear = registration.equipment.filter(item => item.includes('Fishing gear'));
        const snowmobileGear = registration.equipment.filter(item => item.includes('Snowmobile'));
        const otherEquipment = registration.equipment.filter(item => 
            !item.includes('Fishing gear') && !item.includes('Snowmobile')
        );

        let equipmentDisplay = '';
        if (fishingGear.length > 0) {
            equipmentDisplay += `<div class="equipment-category"><strong>🎣 Fishing:</strong><br>${fishingGear.map(item => `<span class="equipment-tag">${item}</span>`).join('')}</div>`;
        }
        if (snowmobileGear.length > 0) {
            equipmentDisplay += `<div class="equipment-category"><strong>🛷 Snowmobile:</strong><br>${snowmobileGear.map(item => `<span class="equipment-tag">${item}</span>`).join('')}</div>`;
        }
        if (otherEquipment.length > 0) {
            equipmentDisplay += `<div class="equipment-category"><strong>💰 Other:</strong><br>${otherEquipment.map(item => `<span class="equipment-tag">${item}</span>`).join('')}</div>`;
        }
        if (registration.equipment.length === 0) {
            equipmentDisplay = '<span class="equipment-tag">No equipment specified</span>';
        }

        return `
            <div class="registration-card">
                <div class="registration-header">
                    <h3 class="participant-name">${this.escapeHtml(registration.fullName)}</h3>
                    <span class="participant-number">#${number}</span>
                </div>
                
                <div class="registration-details">
                    <div class="detail-section">
                        <h4>📞 Contact Information</h4>
                        <p><span class="label">Phone:</span> ${this.escapeHtml(registration.phoneNumber)}</p>
                        <p><span class="label">Email:</span> ${this.escapeHtml(registration.email)}</p>
                        <p><span class="label">Registered:</span> ${registration.registrationDate}</p>
                    </div>

                    <div class="detail-section">
                        <h4>🚨 Emergency Contact</h4>
                        <p><span class="label">Name:</span> ${this.escapeHtml(registration.emergencyName)}</p>
                        <p><span class="label">Phone:</span> ${this.escapeHtml(registration.emergencyPhone)}</p>
                    </div>

                    <div class="detail-section">
                        <h4>🎯 Selected Activities</h4>
                        <div class="activities-list">
                            ${activitiesTags}
                        </div>
                    </div>

                    <div class="detail-section">
                        <h4>🚗 Transportation</h4>
                        <p><span class="label">Willing to Drive:</span> 
                            <span class="driver-status ${driverStatusClass}">${driverStatusText}</span>
                        </p>
                    </div>

                    <div class="detail-section equipment-detail">
                        <h4>🎒 Equipment Available</h4>
                        <div class="equipment-display">
                            ${equipmentDisplay}
                        </div>
                    </div>

                    ${registration.dietaryRestrictions ? `
                        <div class="detail-section">
                            <h4>🍽️ Dietary Requirements</h4>
                            <p>${this.escapeHtml(registration.dietaryRestrictions)}</p>
                        </div>
                    ` : ''}

                    ${registration.comments ? `
                        <div class="detail-section">
                            <h4>💬 Comments</h4>
                            <p>${this.escapeHtml(registration.comments)}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RegistrationApp();
});