        const loginScreen = document.getElementById('login-screen');
        const menuScreen = document.getElementById('menu-screen');
        const balanceScreen = document.getElementById('balance-screen');
        const withdrawScreen = document.getElementById('withdraw-screen');
        const transferScreen = document.getElementById('transfer-screen');
        const historyScreen = document.getElementById('history-screen');
        
        const accountNumberInput = document.querySelector('#account-number');
        const pinInput = document.querySelector('#pin');
        const loginForm = document.querySelector('#login-form');
        const loginResult = document.querySelector('#login-result');
        const welcomeName = document.querySelector('#welcome-name');
        
        const pinDots = document.querySelectorAll('.pin-dot');
        const pinButtons = document.querySelectorAll('.pin-button[data-value]');
        const clearPinButton = document.querySelector('#clear-pin');
        const backspaceButton = document.querySelector('#backspace');
        
        // Navigation buttons
        const logoutButton = document.querySelector('#logout-button');
        const balanceButton = document.querySelector('#balance-button');
        const withdrawButton = document.querySelector('#withdraw-button');
        const transferButton = document.querySelector('#transfer-button');
        const historyButton = document.querySelector('#history-button');
        
        const balanceBackButton = document.querySelector('#balance-back-button');
        const withdrawBackButton = document.querySelector('#withdraw-back-button');
        const transferBackButton = document.querySelector('#transfer-back-button');
        const historyBackButton = document.querySelector('#history-back-button');
        
        // Balance screen elements
        const balanceAccountHolder = document.querySelector('#balance-account-holder');
        const balanceAccountNumber = document.querySelector('#balance-account-number');
        const balanceAccountType = document.querySelector('#balance-account-type');
        const balanceAmount = document.querySelector('#balance-amount');
        
        // Withdrawal screen elements
        const amountButtons = document.querySelectorAll('.amount-button');
        const customAmountInput = document.querySelector('#custom-amount');
        const withdrawConfirmButton = document.querySelector('#withdraw-confirm-button');
        const withdrawResult = document.querySelector('#withdraw-result');
        
        // Transfer screen elements
        const recipientAccountInput = document.querySelector('#recipient-account');
        const transferAmountInput = document.querySelector('#transfer-amount');
        const transferConfirmButton = document.querySelector('#transfer-confirm-button');
        const transferResult = document.querySelector('#transfer-result');
        
        // History screen elements
        const historyAccountHolder = document.querySelector('#history-account-holder');
        const historyAccountNumber = document.querySelector('#history-account-number');
        const transactionList = document.querySelector('#transaction-list');
        
        // account data with balance, account type, and transaction history
        const accounts = [
            {
                firstName: 'Mrs Jane',
                lastName: 'Smith',
                accountNumber: '0976543218',
                pin: '4321',
                balance: 5420.75,
                accountType: 'Savings',
                transactions: [
                    { type: 'deposit', amount: 1000, date: '2023-10-15', description: 'Initial deposit' },
                    { type: 'withdrawal', amount: 200, date: '2023-10-20', description: 'ATM withdrawal' },
                    { type: 'transfer', amount: 500, date: '2023-11-05', description: 'Transfer to John Doe' }
                ]
            },
            {
                firstName: 'Alice',
                lastName: 'Johnson',
                accountNumber: '1122334455',
                pin: '5678',
                balance: 12890.25,
                accountType: 'Checking',
                transactions: [
                    { type: 'deposit', amount: 5000, date: '2023-09-10', description: 'Salary deposit' },
                    { type: 'withdrawal', amount: 300, date: '2023-09-15', description: 'ATM withdrawal' },
                    { type: 'transfer', amount: 1000, date: '2023-10-01', description: 'Transfer to Jane Smith' }
                ]
            },
            {
                firstName: 'Mr Bob',
                lastName: 'Brown',
                accountNumber: '6677889900',
                pin: '8765',
                balance: 3250.50,
                accountType: 'Savings',
                transactions: [
                    { type: 'deposit', amount: 2000, date: '2023-11-01', description: 'Initial deposit' },
                    { type: 'withdrawal', amount: 150, date: '2023-11-10', description: 'ATM withdrawal' }
                ]
            }
        ];
        
        let currentAccount = null;
        
        // PIN pad functionality
        pinButtons.forEach(button => {
            button.addEventListener('click', function() {
                if (pinInput.value.length < 4) {
                    pinInput.value += this.getAttribute('data-value');
                    updatePinDots();
                }
            });
        });
        
        // Clear PIN functionality
        clearPinButton.addEventListener('click', function() {
            pinInput.value = '';
            updatePinDots();
        });
        
        // Backspace functionality
        backspaceButton.addEventListener('click', function() {
            pinInput.value = pinInput.value.slice(0, -1);
            updatePinDots();
        });
        
        // Update PIN dots display
        function updatePinDots() {
            pinDots.forEach((dot, index) => {
                if (index < pinInput.value.length) {
                    dot.classList.add('filled');
                } else {
                    dot.classList.remove('filled');
                }
            });
        }
        
        // Show a specific screen
        function showScreen(screen) {
            // Hide all screens
            document.querySelectorAll('.screen-section').forEach(s => {
                s.classList.remove('active');
            });
            
            // Show the requested screen
            screen.classList.add('active');
        }
        
        // Login form submission
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Find matching account
            const account = accounts.find(acc => 
                acc.accountNumber === accountNumberInput.value && 
                acc.pin === pinInput.value
            );
            
            if (account) {
                // Success - set current account and show menu
                currentAccount = account;
                welcomeName.textContent = `${account.firstName} ${account.lastName}`;
                showScreen(menuScreen);
                loginResult.textContent = '';
            } else {
                // Error - show error message
                loginResult.textContent = 'Invalid account number or PIN. Please try again.';
                loginResult.className = 'result error';
                pinInput.value = '';
                updatePinDots();
            }
        });
        
        // Navigation event handlers
        logoutButton.addEventListener('click', function() {
            currentAccount = null;
            accountNumberInput.value = '';
            pinInput.value = '';
            updatePinDots();
            showScreen(loginScreen);
        });
        
        balanceButton.addEventListener('click', function() {
            if (currentAccount) {
                balanceAccountHolder.textContent = `${currentAccount.firstName} ${currentAccount.lastName}`;
                balanceAccountNumber.textContent = currentAccount.accountNumber;
                balanceAccountType.textContent = currentAccount.accountType;
                balanceAmount.textContent = `$${currentAccount.balance.toFixed(2)}`;
                showScreen(balanceScreen);
            }
        });
        
        withdrawButton.addEventListener('click', function() {
            if (currentAccount) {
                customAmountInput.value = '';
                withdrawResult.textContent = '';
                showScreen(withdrawScreen);
            }
        });
        
        transferButton.addEventListener('click', function() {
            if (currentAccount) {
                recipientAccountInput.value = '';
                transferAmountInput.value = '';
                transferResult.textContent = '';
                showScreen(transferScreen);
            }
        });
        
        historyButton.addEventListener('click', function() {
            if (currentAccount) {
                historyAccountHolder.textContent = `${currentAccount.firstName} ${currentAccount.lastName}`;
                historyAccountNumber.textContent = currentAccount.accountNumber;
                
                // Display transaction history
                transactionList.innerHTML = '';
                if (currentAccount.transactions.length === 0) {
                    transactionList.innerHTML = '<p>No transactions found.</p>';
                } else {
                    currentAccount.transactions.forEach(transaction => {
                        const transactionItem = document.createElement('div');
                        transactionItem.className = 'transaction-item';
                        
                        const transactionType = document.createElement('span');
                        transactionType.className = 'transaction-type';
                        transactionType.textContent = transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1);
                        
                        const transactionDetails = document.createElement('span');
                        transactionDetails.textContent = `${transaction.date} - ${transaction.description}`;
                        
                        const transactionAmount = document.createElement('span');
                        transactionAmount.className = `transaction-amount ${transaction.type}`;
                        transactionAmount.textContent = `$${transaction.amount.toFixed(2)}`;
                        
                        transactionItem.appendChild(transactionType);
                        transactionItem.appendChild(transactionDetails);
                        transactionItem.appendChild(transactionAmount);
                        
                        transactionList.appendChild(transactionItem);
                    });
                }
                
                showScreen(historyScreen);
            }
        });
        
        // Back buttons
        balanceBackButton.addEventListener('click', function() {
            showScreen(menuScreen);
        });
        
        withdrawBackButton.addEventListener('click', function() {
            showScreen(menuScreen);
        });
        
        transferBackButton.addEventListener('click', function() {
            showScreen(menuScreen);
        });
        
        historyBackButton.addEventListener('click', function() {
            showScreen(menuScreen);
        });
        
        // Amount buttons for withdrawal
        amountButtons.forEach(button => {
            button.addEventListener('click', function() {
                customAmountInput.value = this.getAttribute('data-amount');
            });
        });
        
        // Withdrawal confirmation
        withdrawConfirmButton.addEventListener('click', function() {
            const amount = parseFloat(customAmountInput.value);
            
            if (isNaN(amount) || amount <= 0) {
                withdrawResult.textContent = 'Please enter a valid amount.';
                withdrawResult.className = 'result error';
                return;
            }
            
            if (amount > currentAccount.balance) {
                withdrawResult.textContent = 'Insufficient funds.';
                withdrawResult.className = 'result error';
                return;
            }
            
            if (amount > 1000) {
                withdrawResult.textContent = 'Maximum withdrawal amount is $1000.';
                withdrawResult.className = 'result error';
                return;
            }
            
            // Process withdrawal
            currentAccount.balance -= amount;
            currentAccount.transactions.push({
                type: 'withdrawal',
                amount: amount,
                date: new Date().toISOString().split('T')[0],
                description: 'ATM withdrawal'
            });
            
            withdrawResult.textContent = `Successfully withdrew $${amount.toFixed(2)}. New balance: $${currentAccount.balance.toFixed(2)}`;
            withdrawResult.className = 'result success';
            customAmountInput.value = '';
        });
        
        // Transfer confirmation
        transferConfirmButton.addEventListener('click', function() {
            const recipientAccountNumber = recipientAccountInput.value;
            const amount = parseFloat(transferAmountInput.value);
            
            if (recipientAccountNumber === currentAccount.accountNumber) {
                transferResult.textContent = 'Cannot transfer to your own account.';
                transferResult.className = 'result error';
                return;
            }
            
            const recipientAccount = accounts.find(acc => acc.accountNumber === recipientAccountNumber);
            
            if (!recipientAccount) {
                transferResult.textContent = 'Recipient account not found.';
                transferResult.className = 'result error';
                return;
            }
            
            if (isNaN(amount) || amount <= 0) {
                transferResult.textContent = 'Please enter a valid amount.';
                transferResult.className = 'result error';
                return;
            }
            
            if (amount > currentAccount.balance) {
                transferResult.textContent = 'Insufficient funds.';
                transferResult.className = 'result error';
                return;
            }
            
            // Process transfer
            currentAccount.balance -= amount;
            recipientAccount.balance += amount;
            
            // Add transaction to sender's history
            currentAccount.transactions.push({
                type: 'transfer',
                amount: amount,
                date: new Date().toISOString().split('T')[0],
                description: `Transfer to ${recipientAccount.firstName} ${recipientAccount.lastName}`
            });
            
            // Add transaction to recipient's history
            recipientAccount.transactions.push({
                type: 'deposit',
                amount: amount,
                date: new Date().toISOString().split('T')[0],
                description: `Transfer from ${currentAccount.firstName} ${currentAccount.lastName}`
            });
            
            transferResult.textContent = `Successfully transferred $${amount.toFixed(2)} to ${recipientAccount.firstName} ${recipientAccount.lastName}. New balance: $${currentAccount.balance.toFixed(2)}`;
            transferResult.className = 'result success';
            recipientAccountInput.value = '';
            transferAmountInput.value = '';
        });
    