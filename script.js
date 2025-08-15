document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const userContainer = document.getElementById('user-container');
    const searchInput = document.getElementById('search-input');
    const reloadBtn = document.getElementById('reload-btn');
    const loadingIndicator = document.getElementById('loading-indicator');
    const errorContainer = document.getElementById('error-container');
    const errorMessage = document.getElementById('error-message');
    const emptyContainer = document.getElementById('empty-container');
    
    // Store users data globally to enable search without refetching
    let usersData = [];

    // Function to fetch users data from API
    const fetchUsers = async () => {
        // Reset UI state
        hideAllStatusMessages();
        showLoadingIndicator();
        userContainer.innerHTML = '';
        
        try {
            // Fetch data from JSONPlaceholder API
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            
            // Check if the response is ok (status in the range 200-299)
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            
            // Parse JSON response
            const users = await response.json();
            
            // Store users data globally
            usersData = users;
            
            // Hide loading indicator
            hideLoadingIndicator();
            
            // Display users
            if (users.length === 0) {
                showEmptyMessage();
            } else {
                displayUsers(users);
            }
        } catch (error) {
            // Hide loading indicator
            hideLoadingIndicator();
            
            // Show error message
            showErrorMessage(`Failed to fetch users: ${error.message}`);
            console.error('Error fetching users:', error);
        }
    };

    // Function to display users
    const displayUsers = (users) => {
        // Clear previous content
        userContainer.innerHTML = '';
        
        // Check if users array is empty
        if (users.length === 0) {
            showEmptyMessage();
            return;
        }
        
        // Hide any status messages
        hideAllStatusMessages();
        
        // Loop through users and create HTML elements
        users.forEach((user, index) => {
            // Add a slight delay for each card to create a staggered animation effect
            setTimeout(() => {
                const userCard = document.createElement('div');
                userCard.className = 'user-card';
                userCard.style.animationDelay = `${index * 0.1}s`;
                
                // Create user card content with improved layout
                userCard.innerHTML = `
                    <div class="user-header">
                        <div class="user-avatar">
                            <i class="fas fa-user"></i>
                        </div>
                        <h2 class="user-name">${user.name}</h2>
                        <p class="user-username">@${user.username}</p>
                    </div>
                    <div class="user-body">
                        <div class="user-detail">
                            <i class="fas fa-envelope"></i>
                            <div class="user-detail-content">
                                <div class="user-detail-label">Email</div>
                                <div class="user-detail-value">
                                    <a href="mailto:${user.email}">${user.email}</a>
                                </div>
                            </div>
                        </div>
                        <div class="user-detail">
                            <i class="fas fa-phone"></i>
                            <div class="user-detail-content">
                                <div class="user-detail-label">Phone</div>
                                <div class="user-detail-value">${user.phone}</div>
                            </div>
                        </div>
                        <div class="user-detail">
                            <i class="fas fa-globe"></i>
                            <div class="user-detail-content">
                                <div class="user-detail-label">Website</div>
                                <div class="user-detail-value">
                                    <a href="http://${user.website}" target="_blank">${user.website}</a>
                                </div>
                            </div>
                        </div>
                        <div class="user-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <div class="user-detail-content">
                                <div class="user-detail-label">Address</div>
                                <div class="user-detail-value">
                                    ${user.address.street}, ${user.address.suite}<br>
                                    ${user.address.city}, ${user.address.zipcode}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="user-footer">
                        <a href="#" class="user-footer-btn" data-user-id="${user.id}">
                            <i class="fas fa-building"></i> View Company
                        </a>
                    </div>
                `;
                
                // Add user card to container
                userContainer.appendChild(userCard);
                
                // Add event listener for company info button
                const companyBtn = userCard.querySelector('.user-footer-btn');
                companyBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    showCompanyInfo(user);
                });
            }, index * 50); // Staggered delay for animation
        });
    };
    
    // Function to show company information in a modal
    const showCompanyInfo = (user) => {
        // Check if a modal already exists and remove it
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create modal elements
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        
        // Add company information to modal
        modalContent.innerHTML = `
            <div class="modal-header">
                <h3>${user.company.name}</h3>
                <button class="modal-close"><i class="fas fa-times"></i></button>
            </div>
            <div class="modal-body">
                <p><strong>Catchphrase:</strong> ${user.company.catchPhrase}</p>
                <p><strong>Business:</strong> ${user.company.bs}</p>
            </div>
        `;
        
        // Append modal to body
        modalOverlay.appendChild(modalContent);
        document.body.appendChild(modalOverlay);
        
        // Add event listener to close button
        const closeBtn = modalContent.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => {
            modalOverlay.remove();
        });
        
        // Close modal when clicking outside
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.remove();
            }
        });
        
        // Add modal styles if not already added
        if (!document.getElementById('modal-styles')) {
            const modalStyles = document.createElement('style');
            modalStyles.id = 'modal-styles';
            modalStyles.textContent = `
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    animation: fadeIn 0.3s ease-out;
                }
                
                .modal-content {
                    background-color: white;
                    border-radius: 8px;
                    width: 90%;
                    max-width: 500px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                    animation: modalSlideIn 0.3s ease-out;
                }
                
                .modal-header {
                    padding: 15px 20px;
                    border-bottom: 1px solid #eee;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .modal-header h3 {
                    margin: 0;
                    color: #2c3e50;
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    color: #7f8c8d;
                    transition: color 0.3s;
                }
                
                .modal-close:hover {
                    color: #e74c3c;
                }
                
                .modal-body {
                    padding: 20px;
                }
                
                @keyframes modalSlideIn {
                    from { transform: translateY(-50px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;
            document.head.appendChild(modalStyles);
        }
    };

    // Function to filter users based on search input
    const filterUsers = (searchTerm) => {
        if (!searchTerm.trim()) {
            // If search is empty, show all users
            displayUsers(usersData);
            return;
        }
        
        // Convert search term to lowercase for case-insensitive comparison
        const term = searchTerm.toLowerCase();
        
        // Filter users based on name, email, or username
        const filteredUsers = usersData.filter(user => {
            return (
                user.name.toLowerCase().includes(term) ||
                user.email.toLowerCase().includes(term) ||
                user.username.toLowerCase().includes(term) ||
                user.phone.toLowerCase().includes(term) ||
                user.website.toLowerCase().includes(term) ||
                `${user.address.city} ${user.address.street}`.toLowerCase().includes(term)
            );
        });
        
        // Display filtered users
        displayUsers(filteredUsers);
    };

    // UI Helper Functions
    const showLoadingIndicator = () => {
        loadingIndicator.style.display = 'flex';
    };
    
    const hideLoadingIndicator = () => {
        loadingIndicator.style.display = 'none';
    };
    
    const showErrorMessage = (message) => {
        errorMessage.textContent = message;
        errorContainer.style.display = 'flex';
    };
    
    const hideErrorMessage = () => {
        errorContainer.style.display = 'none';
    };
    
    const showEmptyMessage = () => {
        emptyContainer.style.display = 'flex';
    };
    
    const hideEmptyMessage = () => {
        emptyContainer.style.display = 'none';
    };
    
    const hideAllStatusMessages = () => {
        hideLoadingIndicator();
        hideErrorMessage();
        hideEmptyMessage();
    };

    // Event Listeners
    reloadBtn.addEventListener('click', () => {
        // Clear search input when reloading
        searchInput.value = '';
        fetchUsers();
    });
    
    // Add debounce to search input to improve performance
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            filterUsers(e.target.value);
        }, 300); // Wait 300ms after user stops typing
    });

    // Initial fetch when page loads
    fetchUsers();
});
