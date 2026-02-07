// Admin Panel Enhancement Scripts
// Image Upload Handlers and Chat Management

// Profile Image Upload
let profileImageFile = null;
let galleryImageFiles = [];

function setupImageUploadHandlers() {
    // Profile Image Drag & Drop
    const profileDropZone = document.getElementById('profile-image-drop-zone');
    const profileInput = document.getElementById('profile-image-input');

    if (profileDropZone && profileInput) {
        profileDropZone.addEventListener('click', () => profileInput.click());

        profileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                profileImageFile = e.target.files[0];
                previewProfileImage(profileImageFile);
            }
        });

        // Drag and drop events
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            profileDropZone.addEventListener(eventName, preventDefaultEvent, false);
        });

        profileDropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                profileImageFile = files[0];
                profileInput.files = files;
                previewProfileImage(profileImageFile);
            }
        });
    }

    // Gallery Images Drag & Drop
    const galleryDropZone = document.getElementById('gallery-images-drop-zone');
    const galleryInput = document.getElementById('gallery-images-input');

    if (galleryDropZone && galleryInput) {
        galleryDropZone.addEventListener('click', () => galleryInput.click());

        galleryInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                galleryImageFiles = Array.from(e.target.files);
                previewGalleryImages(galleryImageFiles);
            }
        });

        // Drag and drop events
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            galleryDropZone.addEventListener(eventName, preventDefaultEvent, false);
        });

        galleryDropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                galleryImageFiles = Array.from(files);
                galleryInput.files = files;
                previewGalleryImages(galleryImageFiles);
            }
        });
    }
}

function preventDefaultEvent(e) {
    e.preventDefault();
    e.stopPropagation();
}

function previewProfileImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('profile-image-preview-img').src = e.target.result;
        document.getElementById('profile-image-preview').classList.remove('hidden');
        document.getElementById('profile-image-placeholder').classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function previewGalleryImages(files) {
    const previewContainer = document.getElementById('gallery-images-preview');
    const placeholder = document.getElementById('gallery-images-placeholder');

    previewContainer.innerHTML = '';

    files.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const div = document.createElement('div');
            div.className = 'relative group';
            div.innerHTML = `
                <img src="${e.target.result}" class="w-full h-24 object-cover rounded-lg">
                <button type="button" onclick="removeGalleryImage(${index})" 
                    class="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;
            previewContainer.appendChild(div);
        };
        reader.readAsDataURL(file);
    });

    previewContainer.classList.remove('hidden');
    placeholder.classList.add('hidden');
}

function removeProfileImage() {
    profileImageFile = null;
    document.getElementById('profile-image-input').value = '';
    document.getElementById('profile-image-preview').classList.add('hidden');
    document.getElementById('profile-image-placeholder').classList.remove('hidden');
}

function removeGalleryImage(index) {
    galleryImageFiles.splice(index, 1);
    if (galleryImageFiles.length === 0) {
        document.getElementById('gallery-images-preview').classList.add('hidden');
        document.getElementById('gallery-images-placeholder').classList.remove('hidden');
    } else {
        previewGalleryImages(galleryImageFiles);
    }
}

// Upload Images to Server
async function uploadProfileImage() {
    if (!profileImageFile) return null;

    const formData = new FormData();
    formData.append('image', profileImageFile);

    try {
        const response = await fetch('/api/upload/profile', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.success) {
            return data.filename;
        }
    } catch (error) {
        console.error('Failed to upload profile image:', error);
    }
    return null;
}

async function uploadGalleryImages() {
    if (galleryImageFiles.length === 0) return [];

    const formData = new FormData();
    galleryImageFiles.forEach(file => {
        formData.append('images', file);
    });

    try {
        const response = await fetch('/api/upload/gallery', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.success) {
            return data.filenames;
        }
    } catch (error) {
        console.error('Failed to upload gallery images:', error);
    }
    return [];
}

// Override vendor form submission to handle uploads
const originalVendorFormHandler = null;

function enhanceVendorFormSubmission() {
    const vendorForm = document.getElementById('vendor-form');
    if (!vendorForm) return;

    vendorForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const saveButton = vendorForm.querySelector('button[type="submit"]');
        const originalText = saveButton.innerHTML;
        saveButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Uploading...';
        saveButton.disabled = true;

        try {
            // Upload images if provided
            let profileImg = document.getElementById('vendor-profileImg').value;
            let gallery = document.getElementById('vendor-gallery').value;

            if (profileImageFile) {
                const uploadedProfile = await uploadProfileImage();
                if (uploadedProfile) profileImg = uploadedProfile;
            }

            if (galleryImageFiles.length > 0) {
                const uploadedGallery = await uploadGalleryImages();
                if (uploadedGallery.length > 0) {
                    gallery = uploadedGallery.join(', ');
                }
            }

            // Prepare vendor data
            const id = document.getElementById('vendor-id').value;
            const vendorData = {
                name: document.getElementById('vendor-name').value,
                address: document.getElementById('vendor-address').value,
                specialty: document.getElementById('vendor-specialty').value,
                profileImg: profileImg,
                gallery: gallery ? gallery.split(',').map(s => s.trim()).filter(s => s) : [],
                isActive: document.getElementById('vendor-active').checked
            };

            // Save vendor
            if (id) {
                await fetch(`/api/vendors/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(vendorData)
                });
            } else {
                await fetch('/api/vendors', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(vendorData)
                });
            }

            closeVendorModal();
            loadVendors();
            loadStats();
        } catch (error) {
            alert('Failed to save vendor: ' + error.message);
        } finally {
            saveButton.innerHTML = originalText;
            saveButton.disabled = false;
        }
    }, { once: false });
}

// Chat Management Functions
async function loadChats() {
    try {
        const res = await fetch('/api/chats/all');
        const data = await res.json();
        const list = document.getElementById('chats-list');
        const badge = document.getElementById('chat-count-badge');

        const activeChats = data.chats.filter(c => c.status === 'active');
        badge.textContent = activeChats.length;

        if (data.chats.length === 0) {
            list.innerHTML = '<p class="text-gray-500 text-center py-8">No customer chats yet</p>';
            return;
        }

        list.innerHTML = data.chats.map(chat => {
            const time = new Date(chat.lastMessageAt).toLocaleString();
            const statusColor = chat.status === 'active' ? 'bg-green-500' : 'bg-gray-500';
            const lastMessage = chat.messages[chat.messages.length - 1];

            return `
                <div class="glass-card-light rounded-2xl p-5 cursor-pointer hover:bg-white/10 transition-all" 
                     onclick="viewChatDetail('${chat.id}')">
                    <div class="flex items-start justify-between mb-3">
                        <div class="flex-1">
                            <h4 class="text-white font-bold text-lg flex items-center gap-2">
                                ${chat.customerName}
                                <span class="${statusColor} w-2 h-2 rounded-full"></span>
                            </h4>
                            <p class="text-gray-400 text-sm">
                                <i class="fa-solid fa-phone mr-1"></i> ${chat.customerPhone}
                            </p>
                            <p class="text-brand-gold text-sm font-medium mt-1">
                                <i class="fa-solid fa-store mr-1"></i> ${chat.vendorName}
                            </p>
                        </div>
                        <span class="text-xs text-gray-500">${time}</span>
                    </div>
                    <p class="text-gray-300 text-sm truncate">
                        <i class="fa-solid fa-comment mr-1"></i> ${lastMessage.text}
                    </p>
                    <div class="flex gap-2 mt-3">
                        <button onclick="event.stopPropagation(); viewChatDetail('${chat.id}')" 
                            class="flex-1 bg-blue-500/20 text-blue-400 py-2 rounded-lg text-sm hover:bg-blue-500/30 transition-all">
                            <i class="fa-solid fa-eye mr-1"></i> View
                        </button>
                        <button onclick="event.stopPropagation(); markChatClosed('${chat.id}')" 
                            class="px-4 py-2 bg-gray-500/20 text-gray-400 rounded-lg text-sm hover:bg-gray-500/30 transition-all">
                            <i class="fa-solid fa-check"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Failed to load chats:', error);
    }
}

async function viewChatDetail(chatId) {
    try {
        const res = await fetch(`/api/chats/${chatId}`);
        const data = await res.json();

        if (!data.success) return;

        currentChatId = chatId;
        const chat = data.chat;

        document.getElementById('chat-detail-title').textContent = `Chat with ${chat.customerName}`;
        document.getElementById('chat-detail-info').textContent =
            `${chat.customerPhone} • ${chat.vendorName} • ${new Date(chat.createdAt).toLocaleDateString()}`;

        const messagesContainer = document.getElementById('chat-detail-messages');
        messagesContainer.innerHTML = chat.messages.map(msg => {
            const time = new Date(msg.timestamp).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
            const isCustomer = msg.sender === 'customer';

            return `
                <div class="flex ${isCustomer ? 'justify-start' : 'justify-end'}">
                    <div class="max-w-[70%]">
                        <div class="px-4 py-3 rounded-2xl ${isCustomer ? 'bg-white/10' : 'bg-gradient-to-r from-brand-gold to-yellow-500'}">
                            <p class="text-white text-sm">${msg.text}</p>
                        </div>
                        <p class="text-gray-500 text-xs mt-1 ${isCustomer ? 'text-left' : 'text-right'}">${time}</p>
                    </div>
                </div>
            `;
        }).join('');

        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        document.getElementById('chat-detail-modal').classList.remove('hidden');
        document.getElementById('chat-detail-modal').classList.add('flex');
    } catch (error) {
        alert('Failed to load chat details');
    }
}

function closeChatDetail() {
    document.getElementById('chat-detail-modal').classList.add('hidden');
    document.getElementById('chat-detail-modal').classList.remove('flex');
    currentChatId = null;
}

async function sendAdminMessage() {
    if (!currentChatId) return;

    const input = document.getElementById('admin-message-input');
    const text = input.value.trim();

    if (!text) return;

    try {
        const response = await fetch(`/api/chats/${currentChatId}/message`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sender: 'vendor',
                text: text
            })
        });

        const data = await response.json();

        if (data.success) {
            input.value = '';
            viewChatDetail(currentChatId); // Reload to show new message
            loadChats(); // Refresh chat list
        }
    } catch (error) {
        alert('Failed to send message');
    }
}

async function markChatClosed(chatId) {
    if (!confirm('Mark this chat as resolved?')) return;

    try {
        await fetch(`/api/chats/${chatId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'closed' })
        });
        loadChats();
    } catch (error) {
        console.error('Failed to update chat status');
    }
}

// Update switchTab function to load chats
const originalSwitchTab = window.switchTab;
window.switchTab = function (tab) {
    if (typeof originalSwitchTab === 'function') {
        originalSwitchTab(tab);
    }

    if (tab === 'chats') loadChats();
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    setupImageUploadHandlers();
    enhanceVendorFormSubmission();
});
