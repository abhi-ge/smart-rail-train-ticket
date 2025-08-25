 
        // Sample train data
        const trains = [
            {
                name: "Jan Shatabdi Express",
                number: "12057",
                from: "Shivamoga",
                to: "KSR Bengaluru",
                departure: "06:00",
                arrival: "10:00",
                duration: "4h 00m",
                classes: ["Chair Car", "Second Sitting"],
                price: 400,
                type: "Fast",
                aiRecommendation: "Popular choice for daily commuters"
            },
             {
                name: "Vande Bharath Express",
                number: "12055",
                from: "Davanagere",
                to: "KSR Bengaluru",
                departure: "05:00",
                arrival: "08:00",
                duration: "3h 00m",
                classes: ["Chair Car", "Second Sitting"],
                price: 1400,
                type: "Fast",
                aiRecommendation: "Popular choice for daily commuters"
            },
            {
                name: "Rajdhani Express",
                number: "12301",
                from: "New Delhi",
                to: "Mumbai",
                departure: "16:00",
                arrival: "08:00",
                duration: "16h 00m",
                classes: ["First AC", "Second AC", "Third AC"],
                price: 2850,
                type: "Premium",
                aiRecommendation: "Best option for comfort and time savings"
            },
            {
                name: "Shatabdi Express",
                number: "12002",
                from: "New Delhi",
                to: "Mumbai",
                departure: "14:30",
                arrival: "06:30",
                duration: "16h 00m",
                classes: ["Chair Car", "Executive"],
                price: 1950,
                type: "Fast",
                aiRecommendation: "Great value for money with good amenities"
            },
            {
                name: "Duronto Express",
                number: "12213",
                from: "New Delhi",
                to: "Mumbai",
                departure: "12:15",
                arrival: "04:45",
                duration: "16h 30m",
                classes: ["Second AC", "Third AC", "Sleeper"],
                price: 1750,
                type: "Express",
                aiRecommendation: "Non-stop service with minimal delays"
            }
        ];

        // Function to generate train cards
        function generateTrainCards(containerId) {
            const resultsContainer = document.getElementById(containerId);
            resultsContainer.innerHTML = '';
            
            trains.forEach(train => {
                const card = document.createElement('div');
                card.className = 'train-card';
                
                card.innerHTML = `
                    <div class="train-header">
                        <div class="train-name">${train.name} (#${train.number})</div>
                        <div class="train-type">${train.type}</div>
                    </div>
                    <div class="train-body">
                        <div class="route">
                            <div class="station">
                                <div class="station-name">${train.from}</div>
                                <div class="station-time">${train.departure}</div>
                            </div>
                            <div class="divider"></div>
                            <div class="station">
                                <div class="station-name">${train.to}</div>
                                <div class="station-time">${train.arrival}</div>
                            </div>
                        </div>
                        <div class="train-details">
                            <div class="detail">
                                <div class="detail-label">Duration</div>
                                <div class="detail-value">${train.duration}</div>
                            </div>
                            <div class="detail">
                                <div class="detail-label">Available Classes</div>
                                <div class="detail-value">${train.classes.join(', ')}</div>
                            </div>
                        </div>
                        <div class="ai-recommendation">
                            <i class="fas fa-robot"></i>
                            <span>${train.aiRecommendation}</span>
                        </div>
                    </div>
                    <div class="train-footer">
                        <div class="price">₹${train.price}</div>
                        <button class="btn btn-primary book-now-btn" data-train-number="${train.number}" data-train-name="${train.name}" data-from="${train.from}" data-to="${train.to}">Book Now</button>
                    </div>
                `;
                
                resultsContainer.appendChild(card);
            });
            
            // Add event listeners to "Book Now" buttons
            document.querySelectorAll('.book-now-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const trainNumber = this.getAttribute('data-train-number');
                    const trainName = this.getAttribute('data-train-name');
                    const fromStation = this.getAttribute('data-from');
                    const toStation = this.getAttribute('data-to');
                    
                    // Switch to Book Tickets section
                    showSection('book-tickets');
                    
                    // Pre-fill the form
                    document.getElementById('book-from').value = fromStation;
                    document.getElementById('book-to').value = toStation;
                    document.getElementById('train-number').value = `${trainName} (${trainNumber})`;
                    
                    // Scroll to top
                    window.scrollTo(0, 0);
                });
            });
        }

        // Navigation functionality
        function setupNavigation() {
            const navLinks = document.querySelectorAll('.nav-links a, .footer-column a[data-section]');
            const pageSections = document.querySelectorAll('.page-section');
            const homeLink = document.getElementById('home-link');
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const navLinksContainer = document.getElementById('nav-links');
            
            // Function to show a specific section
            function showSection(sectionId) {
                // Hide all sections
                pageSections.forEach(section => {
                    section.classList.remove('active');
                });
                
                // Show the requested section
                document.getElementById(sectionId).classList.add('active');
                
                // Update active link
                navLinks.forEach(link => {
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
                
                // Close mobile menu if open
                navLinksContainer.classList.remove('active');
            }
            
            // Add click events to navigation links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const sectionId = link.getAttribute('data-section');
                    showSection(sectionId);
                    
                    // Scroll to top
                    window.scrollTo(0, 0);
                });
            });
            
            // Home logo click event
            homeLink.addEventListener('click', (e) => {
                e.preventDefault();
                showSection('home');
                window.scrollTo(0, 0);
            });
            
            // Mobile menu toggle
            mobileMenuBtn.addEventListener('click', () => {
                navLinksContainer.classList.toggle('active');
            });
            
            // Make showSection function available globally
            window.showSection = showSection;
        }

// Booking functionality
    function setupBooking() {
        const confirmBookingBtn = document.getElementById('confirm-booking-btn');
        const viewBookingBtn = document.getElementById('view-booking-btn');
        const newBookingBtn = document.getElementById('new-booking-btn');
        const bookingForm = document.getElementById('booking-form-container');
        const bookingConfirmation = document.getElementById('booking-confirmation');
        
        // Payment options selection
document.querySelectorAll('.payment-option').forEach(option => {
  option.addEventListener('click', function() {
    // remove selected class
    document.querySelectorAll('.payment-option').forEach(opt => {
      opt.classList.remove('selected');
    });
    this.classList.add('selected');

    // show corresponding input field
    const type = this.getAttribute('data-type');
    const paymentInput = document.getElementById('payment-input');

    let inputHTML = '';
    if (type === 'card') {
      inputHTML = `
        <label>Card Number:</label>
        <input type="text" placeholder="Enter card number" maxlength="16"><br>
        <label>Expiry Date:</label>
        <input type="month"><br>
        <label>CVV:</label>
        <input type="password" maxlength="3" placeholder="CVV">
      `;
    } else if (type === 'upi') {
      inputHTML = `
        <label>UPI ID:</label>
        <input type="text" placeholder="example@upi">
      `;
    } else if (type === 'wallet') {
      inputHTML = `
        <label>Wallet ID / Number:</label>
        <input type="text" placeholder="Enter wallet number">
      `;
    } else if (type === 'netbanking') {
      inputHTML = `
        <label>Select Bank:</label>
        <select>
          <option value="">-- Select Bank --</option>
          <option>HDFC Bank</option>
          <option>SBI</option>
          <option>ICICI Bank</option>
          <option>Axis Bank</option>
        </select>
      `;
    }

    paymentInput.innerHTML = inputHTML;
  });
});

        
        confirmBookingBtn.addEventListener('click', function() {
            // Basic form validation
            const passengerName = document.getElementById('passenger-name').value;
            const passengerAge = document.getElementById('passenger-age').value;
            const contactNumber = document.getElementById('contact-number').value;
            const fromStation = document.getElementById('book-from').value;
            const toStation = document.getElementById('book-to').value;
            const journeyDate = document.getElementById('book-date').value;
            const trainClass = document.getElementById('book-class').value;
            const passengersCount = document.getElementById('passengers').value;
            const trainInfo = document.getElementById('train-number').value;
            
            if (!passengerName || !passengerAge || !contactNumber || !fromStation || !toStation) {
                alert('Please fill in all required details');
                return;
            }
            
            // Get selected payment method
            const paymentMethod = document.querySelector('.payment-option.selected').getAttribute('data-method');
            
            // Generate a random booking ID
            const bookingId = 'RS' + Math.floor(100000000 + Math.random() * 900000000);
            
            // Calculate fare based on class and passengers
            let baseFare = 0;
            if (trainClass === 'economy') baseFare = 1200;
            else if (trainClass === 'business') baseFare = 1800;
            else if (trainClass === 'first') baseFare = 2500;
            
            const totalFare = baseFare * parseInt(passengersCount);
            
            // Create a new booking object
            const newBooking = {
                id: bookingId,
                train: trainInfo,
                from: fromStation,
                to: toStation,
                date: formatDate(journeyDate),
                departure: "16:00", // Default value for demo
                passengers: passengersCount,
                passengerName: passengerName,
                class: trainClass,
                fare: totalFare,
                status: 'confirmed'
            };
            
            // Save to localStorage (or add to the page in a real application)
            saveBooking(newBooking);
            
            // For demo purposes, we'll just show the confirmation
            bookingForm.style.display = 'none';
            bookingConfirmation.style.display = 'block';
        });
        
        viewBookingBtn.addEventListener('click', function() {
            showSection('my-bookings');
            // Refresh the bookings display
            displayBookings();
        });
        
        newBookingBtn.addEventListener('click', function() {
            // Reset form and show it again
            document.getElementById('passenger-name').value = '';
            document.getElementById('passenger-age').value = '';
            document.getElementById('contact-number').value = '';
            document.getElementById('book-from').value = '';
            document.getElementById('book-to').value = '';
            document.getElementById('train-number').value = '';
            
            bookingConfirmation.style.display = 'none';
            bookingForm.style.display = 'block';
        });
    }

    // Function to format date
    function formatDate(dateString) {
        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    // Function to save booking to localStorage
    function saveBooking(booking) {
        let bookings = JSON.parse(localStorage.getItem('railSmartBookings')) || [];
        bookings.push(booking);
        localStorage.setItem('railSmartBookings', JSON.stringify(bookings));
    }

    // Function to display bookings
    function displayBookings() {
        const bookingsContainer = document.querySelector('#my-bookings .container');
        let bookingsHTML = '<h2 class="section-title">My Bookings</h2>';
        
        const bookings = JSON.parse(localStorage.getItem('railSmartBookings')) || [];
        
        if (bookings.length === 0) {
            bookingsHTML += '<p class="no-bookings">You have no bookings yet.</p>';
            bookingsContainer.innerHTML = bookingsHTML;
            return;
        }
        
        bookings.forEach(booking => {
            const statusClass = booking.status === 'confirmed' ? 'confirmed' : 
                              booking.status === 'pending' ? 'pending' : 'cancelled';
            
            bookingsHTML += `
                <div class="booking-card">
                    <div class="booking-info">
                        <h3>${booking.train}</h3>
                        <p>${booking.from} to ${booking.to}</p>
                        <p>Date: ${booking.date} | Departure: ${booking.departure}</p>
                        <p>Passenger: ${booking.passengerName} | Class: ${booking.class}</p>
                        <p>Booking ID: ${booking.id} | Fare: ₹${booking.fare}</p>
                    </div>
                    <div class="booking-actions">
                        <span class="status ${statusClass}">${booking.status}</span>
                        <button class="btn btn-primary view-ticket-btn" data-booking-id="${booking.id}">View Ticket</button>
                        <button class="btn cancel-ticket-btn" data-booking-id="${booking.id}" data-fare="${booking.fare}">Cancel</button>
                    </div>
                </div>
            `;
        });
        
        bookingsContainer.innerHTML = bookingsHTML;
        
        // Reattach event listeners to the new buttons
        setupViewTicket();
        setupCancelTicket();
    }

        // View Ticket functionality
        function setupViewTicket() {
            const viewTicketButtons = document.querySelectorAll('.view-ticket-btn');
            const ticketModal = document.getElementById('ticket-modal');
            const closeTicketModal = document.getElementById('close-ticket-modal');
            const closeTicketBtn = document.getElementById('close-ticket');
            const downloadTicketBtn = document.getElementById('download-ticket');
            
            viewTicketButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const bookingId = this.getAttribute('data-booking-id');
                    
                    // Set ticket details based on booking ID
                    document.getElementById('ticket-booking-id').textContent = bookingId;
                    
                    // Show the modal
                    ticketModal.classList.add('active');
                });
            });
            
            // Close modal events
            closeTicketModal.addEventListener('click', function() {
                ticketModal.classList.remove('active');
            });
            
            closeTicketBtn.addEventListener('click', function() {
                ticketModal.classList.remove('active');
            });
            
            downloadTicketBtn.addEventListener('click', function() {
                alert('Ticket download functionality would be implemented here.');
            });
            
            // Close modal if clicked outside
            ticketModal.addEventListener('click', function(e) {
                if (e.target === ticketModal) {
                    ticketModal.classList.remove('active');
                }
            });
        }

        // Cancel Ticket functionality
        function setupCancelTicket() {
            const cancelButtons = document.querySelectorAll('.cancel-ticket-btn');
            const cancellationModal = document.getElementById('cancellation-modal');
            const closeCancelModal = document.getElementById('close-cancellation-modal');
            const closeCancelBtn = document.getElementById('close-cancel');
            const confirmCancelBtn = document.getElementById('confirm-cancel');
            
            cancelButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const bookingId = this.getAttribute('data-booking-id');
                    const fare = parseInt(this.getAttribute('data-fare'));
                    
                    // Calculate cancellation charge (10% of fare)
                    const cancellationCharge = Math.round(fare * 0.1);
                    const refundAmount = fare - cancellationCharge;
                    
                    // Set cancellation details
                    document.getElementById('cancel-booking-id').textContent = bookingId;
                    document.getElementById('cancel-charge').textContent = `₹${cancellationCharge}`;
                    document.getElementById('cancel-refund').textContent = `₹${refundAmount}`;
                    
                    // Show the modal
                    cancellationModal.classList.add('active');
                });
            });
            
            // Close modal events
            closeCancelModal.addEventListener('click', function() {
                cancellationModal.classList.remove('active');
            });
            
            closeCancelBtn.addEventListener('click', function() {
                cancellationModal.classList.remove('active');
            });
            
            confirmCancelBtn.addEventListener('click', function() {
                const bookingId = document.getElementById('cancel-booking-id').textContent;
                
                // In a real app, this would call an API to cancel the ticket
                alert(`Ticket ${bookingId} has been cancelled successfully. Refund will be processed within 7 business days.`);
                
                // Close the modal
                cancellationModal.classList.remove('active');
                
                // Update the UI (in a real app, this would refresh the booking list)
                const bookingElement = document.querySelector(`.cancel-ticket-btn[data-booking-id="${bookingId}"]`).closest('.booking-card');
                bookingElement.querySelector('.status').textContent = 'Cancelled';
                bookingElement.querySelector('.status').className = 'status cancelled';
                bookingElement.querySelector('.cancel-ticket-btn').style.display = 'none';
            });
            
            // Close modal if clicked outside
            cancellationModal.addEventListener('click', function(e) {
                if (e.target === cancellationModal) {
                    cancellationModal.classList.remove('active');
                }
            });
        }

        // AI Assistant functionality
        function setupAIAssistant() {
            const assistantBtn = document.getElementById('assistant-btn');
            const chatContainer = document.getElementById('chat-container');
            const closeChat = document.getElementById('close-chat');
            const chatMessages = document.getElementById('chat-messages');
            const userInput = document.getElementById('user-input');
            const sendBtn = document.getElementById('send-btn');
            const suggestionChips = document.querySelectorAll('.chip');

            // Toggle chat window
            assistantBtn.addEventListener('click', () => {
                chatContainer.classList.toggle('active');
            });

            closeChat.addEventListener('click', () => {
                chatContainer.classList.remove('active');
            });

            // Send message function
            function sendMessage() {
                const message = userInput.value.trim();
                if (message) {
                    addMessage(message, 'user');
                    userInput.value = '';
                    
                    // Simulate AI response after a short delay
                    setTimeout(() => {
                        generateAIResponse(message);
                    }, 1000);
                }
            }

            // Send message on button click
            sendBtn.addEventListener('click', sendMessage);

            // Send message on Enter key
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });

            // Add click events to suggestion chips
            suggestionChips.forEach(chip => {
                chip.addEventListener('click', () => {
                    const query = chip.getAttribute('data-query');
                    addMessage(query, 'user');
                    
                    // Simulate AI response after a short delay
                    setTimeout(() => {
                        generateAIResponse(query);
                    }, 1000);
                });
            });

            // Add message to chat
            function addMessage(text, sender) {
                const messageElement = document.createElement('div');
                messageElement.classList.add('message', sender);
                messageElement.textContent = text;
                chatMessages.appendChild(messageElement);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }

            // Generate AI response
            function generateAIResponse(query) {
                query = query.toLowerCase();
                let response = '';
                
                if (query.includes('book') || query.includes('ticket')) {
                    response = 'I can help you book a ticket. Please tell me your departure and arrival stations, travel date, and preferred class.';
                } else if (query.includes('cancel')) {
                    response = 'To cancel your booking, please go to "My Bookings" section. You can cancel tickets up to 4 hours before departure. A cancellation fee of 10% will be applied.';
                } else if (query.includes('payment') || query.includes('pay')) {
                    response = 'We accept credit/debit cards, UPI, net banking, and popular Wallet. All payments are secure and encrypted.';
                } else if (query.includes('mumbai') || query.includes('best train')) {
                    response = 'The best trains to Mumbai are Rajdhani Express (fastest), Shatabdi Express (day journey), and Duronto Express (non-stop). Would you like me to show you available trains?';
                } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
                    response = 'Hello! How can I help you with your train travel today?';
                } else {
                    response = 'I\'m here to help with your train booking needs. You can ask me about trains, booking, cancellation, or payment options.';
                }
                
                addMessage(response, 'bot');
            }
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Set up navigation
            setupNavigation();
            
            // Set up booking functionality
            setupBooking();
            
            // Set up view ticket functionality
            setupViewTicket();
            
            // Set up cancel ticket functionality
            setupCancelTicket();
            
            // Set up AI assistant
            setupAIAssistant();
            
            // Generate initial train cards
            generateTrainCards('results');
            
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('date').setAttribute('min', today);
            document.getElementById('book-date').setAttribute('min', today);
            document.getElementById('status-date').setAttribute('min', today);
            
            // Search button event listeners
            document.getElementById('search-btn').addEventListener('click', function() {
                const from = document.getElementById('from').value;
                const to = document.getElementById('to').value;
                
                if (!from || !to) {
                    alert('Please enter both departure and arrival stations.');
                    return;
                }
                
                generateTrainCards('results');
                document.querySelector('.section-title').scrollIntoView({ behavior: 'smooth' });
            });
            
            document.getElementById('status-check-btn').addEventListener('click', function() {
                const trainNumber = document.getElementById('status-train-number').value;
                
                if (!trainNumber) {
                    alert('Please enter a train number or name.');
                    return;
                }
                
                // In a real app, this would fetch live status data
                alert(`Checking live status for train: ${trainNumber}`);
            });
        });
    