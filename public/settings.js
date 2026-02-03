// Settings Modal Functionality with RGBA Support
document.addEventListener('DOMContentLoaded', function() {
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const modalOverlay = document.getElementById('settingsModalOverlay');
    const closeModal = document.getElementById('settingsCloseModal');
    const settingsCancelBtn = document.getElementById('settingsCancelBtn');
    const settingsSaveBtn = document.getElementById('settingsSaveBtn');
    const settingsResetBtn = document.getElementById('settingsResetBtn');
    const bgOptions = document.querySelectorAll('input[name="background"]');

    // RGBA elements
    const redInput = document.getElementById('redInput');
    const greenInput = document.getElementById('greenInput');
    const blueInput = document.getElementById('blueInput');
    const alphaInput = document.getElementById('alphaInput');
    const redNumber = document.getElementById('redNumber');
    const greenNumber = document.getElementById('greenNumber');
    const blueNumber = document.getElementById('blueNumber');
    const alphaNumber = document.getElementById('alphaNumber');
    const alphaPercentage = document.getElementById('alphaPercentage');
    const rgbaPreview = document.getElementById('rgbaPreview');
    const rgbaInfo = document.getElementById('rgbaInfo');
    const applyRgbaBtn = document.getElementById('applyRgbaBtn');

    // Background gradients mapping
    const gradients = {
        'gradient-1': 'linear-gradient(135deg, #002fff 0%, #4c00ff 100%)',
        'gradient-2': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-3': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'gradient-4': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'gradient-5': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'gradient-6': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    };

    let currentBackground = localStorage.getItem('selectedBackground') || 'gradient-1';
    let selectedBackground = currentBackground;
    let currentRgba = localStorage.getItem('selectedRgba') || null;
    let selectedRgba = currentRgba;

    // Initialize background on page load
    function initializeBackground() {
        const bgValue = localStorage.getItem('selectedBackground') || 'gradient-1';
        const rgbaValue = localStorage.getItem('selectedRgba');

        if (rgbaValue) {
            // Apply RGBA background
            document.body.style.background = rgbaValue;
            currentRgba = rgbaValue;
            selectedRgba = rgbaValue;
            parseRgbaToInputs(rgbaValue);
        } else {
            // Apply gradient background
            document.body.style.background = gradients[bgValue];
            const bgElement = document.getElementById('bg' + bgValue.replace('gradient-', ''));
            if (bgElement) {
                bgElement.checked = true;
            }
        }
        
        currentBackground = bgValue;
        selectedBackground = bgValue;
    }

    // Parse RGBA string to inputs
    function parseRgbaToInputs(rgbaString) {
        const rgbaRegex = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/;
        const match = rgbaString.match(rgbaRegex);
        
        if (match) {
            const r = match[1];
            const g = match[2];
            const b = match[3];
            const a = Math.round(parseFloat(match[4]) * 100);
            
            redInput.value = r;
            greenInput.value = g;
            blueInput.value = b;
            alphaInput.value = a;
            redNumber.value = r;
            greenNumber.value = g;
            blueNumber.value = b;
            alphaNumber.value = a;
            
            updateRgbaPreview();
        }
    }

    // Update RGBA preview and info
    function updateRgbaPreview() {
        const r = parseInt(redInput.value);
        const g = parseInt(greenInput.value);
        const b = parseInt(blueInput.value);
        const a = parseInt(alphaInput.value) / 100;
        const alphaPercent = parseInt(alphaInput.value);

        const rgbaColor = `rgba(${r}, ${g}, ${b}, ${a})`;
        
        rgbaPreview.style.background = rgbaColor;
        rgbaInfo.textContent = rgbaColor;
        alphaPercentage.textContent = alphaPercent + '%';
    }

    // Sync range and number inputs for RGBA
    function syncRgbaInputs() {
        redInput.addEventListener('input', function() {
            redNumber.value = this.value;
            updateRgbaPreview();
        });

        greenInput.addEventListener('input', function() {
            greenNumber.value = this.value;
            updateRgbaPreview();
        });

        blueInput.addEventListener('input', function() {
            blueNumber.value = this.value;
            updateRgbaPreview();
        });

        alphaInput.addEventListener('input', function() {
            alphaNumber.value = this.value;
            updateRgbaPreview();
        });

        // Number inputs
        redNumber.addEventListener('input', function() {
            let val = parseInt(this.value);
            if (isNaN(val)) val = 0;
            if (val < 0) val = 0;
            if (val > 255) val = 255;
            this.value = val;
            redInput.value = val;
            updateRgbaPreview();
        });

        greenNumber.addEventListener('input', function() {
            let val = parseInt(this.value);
            if (isNaN(val)) val = 0;
            if (val < 0) val = 0;
            if (val > 255) val = 255;
            this.value = val;
            greenInput.value = val;
            updateRgbaPreview();
        });

        blueNumber.addEventListener('input', function() {
            let val = parseInt(this.value);
            if (isNaN(val)) val = 0;
            if (val < 0) val = 0;
            if (val > 255) val = 255;
            this.value = val;
            blueInput.value = val;
            updateRgbaPreview();
        });

        alphaNumber.addEventListener('input', function() {
            let val = parseInt(this.value);
            if (isNaN(val)) val = 100;
            if (val < 0) val = 0;
            if (val > 100) val = 100;
            this.value = val;
            alphaInput.value = val;
            updateRgbaPreview();
        });
    }

    // Open modal
    function openModal() {
        if (settingsModal) {
            settingsModal.classList.add('active');
            modalOverlay.classList.add('active');
            selectedBackground = currentBackground;
            selectedRgba = currentRgba;
            
            if (currentRgba) {
                parseRgbaToInputs(currentRgba);
            } else {
                const bgElement = document.getElementById(selectedBackground.replace('gradient-', 'bg'));
                if (bgElement) {
                    bgElement.checked = true;
                }
            }
        }
    }

    // Close modal
    function closeSettings() {
        if (settingsModal) {
            settingsModal.classList.remove('active');
            modalOverlay.classList.remove('active');
        }
    }

    // Update background preview for gradients
    bgOptions.forEach(option => {
        option.addEventListener('change', function() {
            selectedBackground = this.value;
            selectedRgba = null; // Clear RGBA when selecting gradient
            document.body.style.background = gradients[selectedBackground];
        });
    });

    // Apply RGBA button
    if (applyRgbaBtn) {
        applyRgbaBtn.addEventListener('click', function() {
            const r = parseInt(redInput.value);
            const g = parseInt(greenInput.value);
            const b = parseInt(blueInput.value);
            const a = parseInt(alphaInput.value) / 100;
            
            const rgbaColor = `rgba(${r}, ${g}, ${b}, ${a})`;
            selectedRgba = rgbaColor;
            document.body.style.background = rgbaColor;
            showNotification('✓ Warna RGBA diterapkan!', 'success');
        });
    }

    // Save settings
    if (settingsSaveBtn) {
        settingsSaveBtn.addEventListener('click', function() {
            if (selectedRgba) {
                localStorage.setItem('selectedRgba', selectedRgba);
                localStorage.removeItem('selectedBackground');
                currentRgba = selectedRgba;
            } else {
                localStorage.setItem('selectedBackground', selectedBackground);
                localStorage.removeItem('selectedRgba');
                currentBackground = selectedBackground;
            }
            closeSettings();
            showNotification('✓ Pengaturan background berhasil disimpan!', 'success');
        });
    }

    // Cancel changes
    if (settingsCancelBtn) {
        settingsCancelBtn.addEventListener('click', function() {
            if (currentRgba) {
                selectedRgba = currentRgba;
                document.body.style.background = currentRgba;
            } else {
                selectedBackground = currentBackground;
                document.body.style.background = gradients[currentBackground];
                const bgElement = document.getElementById(currentBackground.replace('gradient-', 'bg'));
                if (bgElement) {
                    bgElement.checked = true;
                }
            }
            closeSettings();
        });
    }

    // Reset to default
    if (settingsResetBtn) {
        settingsResetBtn.addEventListener('click', function() {
            selectedBackground = 'gradient-1';
            selectedRgba = null;
            document.body.style.background = gradients['gradient-1'];
            const bgElement = document.getElementById('bg1');
            if (bgElement) {
                bgElement.checked = true;
            }
            // Reset RGBA to default blue
            redInput.value = 0;
            greenInput.value = 47;
            blueInput.value = 255;
            alphaInput.value = 100;
            redNumber.value = 0;
            greenNumber.value = 47;
            blueNumber.value = 255;
            alphaNumber.value = 100;
            updateRgbaPreview();
        });
    }

    // Event listeners
    if (settingsBtn) {
        settingsBtn.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeSettings);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeSettings);
    }

    // Close modal when clicking on modal itself (but not on content)
    if (settingsModal) {
        settingsModal.addEventListener('click', function(e) {
            if (e.target === settingsModal) {
                closeSettings();
            }
        });
    }

    // Keyboard shortcut: ESC to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && settingsModal && settingsModal.classList.contains('active')) {
            closeSettings();
        }
    });

    // Show notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#d4edda' : '#d1ecf1'};
            color: ${type === 'success' ? '#155724' : '#0c5460'};
            padding: 15px 20px;
            border-radius: 5px;
            border: 1px solid ${type === 'success' ? '#c3e6cb' : '#bee5eb'};
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 2000);
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.vehicle-card');
            
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(searchTerm) ? 'block' : 'none';
            });
        });
    }

    // Initialize RGBA inputs sync
    syncRgbaInputs();

    // Initialize on page load
    initializeBackground();
});
