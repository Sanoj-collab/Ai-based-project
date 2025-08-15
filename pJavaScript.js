// Simulate resume upload functionality
        document.getElementById('resumeUpload').addEventListener('change', function(e) {
            if (e.target.files.length > 0) {
                simulateProcessing();
            }
        });

        // Job selection functionality
        document.getElementById('jobSelect').addEventListener('change', function() {
            if (this.value) {
                simulateProcessing();
            }
        });

        // Simulate AI processing with progress bar
        function simulateProcessing() {
            // Create processing overlay
            const overlay = document.createElement('div');
            overlay.className = 'fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50';
            
            const processingCard = document.createElement('div');
            processingCard.className = 'bg-white p-6 rounded-lg shadow-xl max-w-md w-full';
            
            const header = document.createElement('h3');
            header.className = 'text-lg font-semibold text-gray-800 mb-4';
            header.textContent = 'AI Processing Resumes';
            
            const progressContainer = document.createElement('div');
            progressContainer.className = 'h-4 bg-gray-200 rounded-full overflow-hidden mb-2';
            
            const progressBar = document.createElement('div');
            progressBar.className = 'h-full bg-blue-600 progress-bar w-0';
            
            const statusText = document.createElement('p');
            statusText.className = 'text-sm text-gray-600';
            statusText.textContent = 'Starting analysis...';
            
            progressContainer.appendChild(progressBar);
            processingCard.appendChild(header);
            processingCard.appendChild(progressContainer);
            processingCard.appendChild(statusText);
            overlay.appendChild(processingCard);
            document.body.appendChild(overlay);
            
            // Simulate progress
            let progress = 0;
            const statuses = [
                'Parsing resume data...',
                'Extracting skills and experience...',
                'Matching with job requirements...',
                'Analyzing candidate qualifications...',
                'Generating match scores...',
                'Ranking candidates...',
                'Finalizing results...'
            ];
            
            const interval = setInterval(() => {
                progress += 15;
                progressBar.style.width = `${Math.min(progress, 100)}%`;
                
                if (progress <= 100) {
                    statusText.textContent = statuses[Math.floor((progress / 100) * statuses.length)];
                }
                
                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        document.body.removeChild(overlay);
                        showSuccessMessage();
                    }, 500);
                }
            }, 600);
        }
        
        function showSuccessMessage() {
            const alert = document.createElement('div');
            alert.className = 'fixed top-4 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-md z-50 flex items-center';
            alert.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span>Resumes processed successfully! Candidates have been ranked.</span>
                <button class="ml-4 text-green-800 hover:text-green-900" onclick="this.parentNode.remove()">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                </button>
            `;
            document.body.appendChild(alert);
            
            setTimeout(() => {
                if (document.body.contains(alert)) {
                    alert.remove();
                }
            }, 5000);
        }
        
        // View details functionality for candidate cards
        document.querySelectorAll('.resume-card button:first-of-type').forEach(button => {
            button.addEventListener('click', function() {
                const candidateName = this.closest('.resume-card').querySelector('h4').textContent;
                showCandidateDetails(candidateName);
            });
        });
        
        function showCandidateDetails(name) {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50';
            modal.innerHTML = `
                <div class="bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="text-xl font-semibold text-gray-800">${name} - Detailed Profile</h3>
                        <button class="text-gray-500 hover:text-gray-700" id="closeModal">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <div class="mb-6">
                        <h4 class="text-lg font-medium text-gray-700 mb-2">AI Analysis Summary</h4>
                        <div class="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <p class="text-gray-700 mb-3">This candidate is a <span class="font-semibold">strong match</span> for the Frontend Developer position based on skills, experience, and education.</p>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <h5 class="text-sm font-medium text-gray-700 mb-1">Skills Match</h5>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-green-500 rounded-full" style="width: 92%"></div>
                                    </div>
                                    <p class="text-xs text-gray-500 mt-1">92% match with required skills</p>
                                </div>
                                <div>
                                    <h5 class="text-sm font-medium text-gray-700 mb-1">Experience Match</h5>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-green-500 rounded-full" style="width: 88%"></div>
                                    </div>
                                    <p class="text-xs text-gray-500 mt-1">88% relevant experience</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <h4 class="text-lg font-medium text-gray-700 mb-3">Professional Experience</h4>
                            <div class="space-y-4">
                                <div>
                                    <h5 class="font-medium text-gray-800">Senior Frontend Developer</h5>
                                    <p class="text-sm text-gray-600">TechCorp Inc. • 2019 - Present</p>
                                    <ul class="list-disc list-inside text-sm text-gray-600 mt-2">
                                        <li>Led development of responsive web applications</li>
                                        <li>Implemented modern React architecture patterns</li>
                                        <li>Mentored junior developers</li>
                                    </ul>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-800">Frontend Developer</h5>
                                    <p class="text-sm text-gray-600">WebSolutions • 2016 - 2019</p>
                                    <ul class="list-disc list-inside text-sm text-gray-600 mt-2">
                                        <li>Built interactive UI components</li>
                                        <li>Optimized application performance</li>
                                        <li>Collaborated with design team</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h4 class="text-lg font-medium text-gray-700 mb-3">Skills Assessment</h4>
                            <div class="space-y-3">
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium text-gray-700">React</span>
                                        <span class="text-sm text-gray-600">Expert</span>
                                    </div>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 95%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium text-gray-700">TypeScript</span>
                                        <span class="text-sm text-gray-600">Advanced</span>
                                    </div>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 85%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium text-gray-700">CSS/SCSS</span>
                                        <span class="text-sm text-gray-600">Advanced</span>
                                    </div>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 90%"></div>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex justify-between mb-1">
                                        <span class="text-sm font-medium text-gray-700">Testing (Jest)</span>
                                        <span class="text-sm text-gray-600">Intermediate</span>
                                    </div>
                                    <div class="h-2 bg-gray-200 rounded-full">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 75%"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mb-6">
                        <h4 class="text-lg font-medium text-gray-700 mb-3">Education</h4>
                        <div class="space-y-3">
                            <div>
                                <h5 class="font-medium text-gray-800">B.S. Computer Science</h5>
                                <p class="text-sm text-gray-600">Stanford University • 2012 - 2016</p>
                                <p class="text-sm text-gray-600 mt-1">GPA: 3.8/4.0</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex justify-end space-x-3">
                        <button class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition duration-150 ease-in-out">Download Resume</button>
                        <button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-150 ease-in-out">Schedule Interview</button>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            document.getElementById('closeModal').addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        }