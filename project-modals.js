class ProjectModals {
    constructor() {
        this.modals = [];
        this.currentModal = null;
        this.projectData = [
            {
                "id": "vani",
                "title": "Project VANI – Expressive Humanoid Head",
                "icon": "fas fa-robot",
                "status": "In Progress",
                "description": "31-DOF open-source humanoid head designed to drive expression, gaze and neck motion from one emotional-intent model. CAD and digital twin done; hardware build next.",
                "fullDescription": "An independent project: a 31-DOF open-source humanoid head (27 face + 4 neck) designed so that expression, gaze and neck motion all come from a single emotional-intent model. The mechanical CAD is done in Fusion 360, and a Three.js digital twin mirrors all 31 DOF. The planned control stack is an ESP32-S3 with PCA9685 servo drivers running a 200 Hz loop, with a Jetson Orin Nano for real-time perception. Next: 3D print and assemble the hardware, then run a user study on how legible the expressions are.",
                "technologies": [
                    "ESP32-S3",
                    "PCA9685",
                    "Jetson Orin Nano",
                    "Fusion 360",
                    "Three.js",
                    "HRI"
                ],
                "features": [
                    "31 DOF: 27 face + 4 neck",
                    "Four-bar linkage jaw and 4-DOF neck designed in Fusion 360",
                    "Planned: ESP32-S3 + PCA9685 control loop at 200 Hz",
                    "Planned: Jetson Orin Nano for real-time perception",
                    "Three.js digital twin with FACS presets, gaze-follow and lip-sync",
                    "User study on emotion legibility being designed"
                ],
                "github": "",
                "demo": "https://drive.google.com/file/d/1R_C3ZCTyDarFfkCss0DL-TyMNPqjbkKE/view"
            },
            {
                "id": "cobot-twin",
                "title": "Cobot Digital Twin (IIT Delhi)",
                "icon": "fas fa-cogs",
                "status": "Completed",
                "description": "Open-source ROS 2 / Gazebo digital twin of the Addverb Synchro 5 six-DOF cobot with PID position, velocity and effort control.",
                "fullDescription": "Built during my project internship at IIT Delhi (Dec 2025 – Jan 2026) under Dr. Shubhendu Bhasin. An open-source ROS 2 Humble / Gazebo digital twin of the Addverb Synchro 5 six-DOF collaborative robot, with a control architecture that mirrors the physical hardware. Three isolated control modes (PID position, velocity and effort) are exposed over a standard ROS 2 interface, and the repository has a reproducible setup. Next step: gravity compensation and computed-torque control.",
                "technologies": [
                    "ROS 2 Humble",
                    "Gazebo",
                    "Python",
                    "Control Systems"
                ],
                "features": [
                    "Six-DOF Addverb Synchro 5 model in Gazebo",
                    "PID position, velocity and effort control modes",
                    "Standard ROS 2 Float64MultiArray interface",
                    "Open source with reproducible setup"
                ],
                "github": "https://github.com/jayInnovates/cobot_digital_twin",
                "demo": ""
            },
            {
                "id": "aetherbridge",
                "title": "AetherBridge Voice Gateway (SIH 2026)",
                "icon": "fas fa-broadcast-tower",
                "status": "Completed",
                "description": "Raspberry Pi 5 gateway carrying two-way voice between an unmodified handheld radio and a remote console over UDP.",
                "fullDescription": "Smart India Hackathon 2026, hardware category, team of six with Dr. Koushik Guha as mentor. I was the hardware and RF lead for a Raspberry Pi 5 gateway that carries two-way voice between an unmodified handheld radio and a remote operations console over UDP. PTT is keyed through an optocoupler, and an isolated two-ground-net interface stops the shared MIC−/PTT pin from keying the radio.",
                "technologies": [
                    "Raspberry Pi 5",
                    "RF",
                    "Audio interfacing",
                    "UDP"
                ],
                "features": [
                    "Two-way radio-to-console voice over UDP",
                    "Optocoupler PTT keying",
                    "Isolated two-ground-net radio interface",
                    "Works with an unmodified handheld radio"
                ],
                "github": "",
                "demo": "https://youtu.be/tkqCo-wn2p8"
            },
            {
                "id": "drone-flag",
                "title": "Drone-based Flag Hoisting System",
                "icon": "fas fa-flag",
                "status": "Completed",
                "description": "Quadcopter that carried the national flag to the Independence Day 2025 ceremony and unfurled it on command.",
                "fullDescription": "On 15 August 2025 a quadcopter carried a furled national flag from the campus library at National Institute of Technology Silchar to the Independence Day celebration and unfurled it over the crowd. Under Dr. Wasim Arif, I built the electronics and the release mechanism: a servo latch driven by an ESP8266 that reads one value from Firebase over Wi-Fi (0 = locked, 1 = release). Teammates flew the drone.",
                "technologies": [
                    "ESP8266",
                    "Firebase",
                    "Servo",
                    "Drones"
                ],
                "features": [
                    "Servo latch release mechanism",
                    "ESP8266 reading a Firebase Realtime Database value over Wi-Fi",
                    "Bench tests and night release rehearsals before the event",
                    "Flown on Independence Day 2025"
                ],
                "github": "https://github.com/jayInnovates/drone-flag-hoisting",
                "demo": ""
            },
            {
                "id": "dialysis",
                "title": "Dialysis Blood-Flow Monitoring Electronics",
                "icon": "fas fa-heartbeat",
                "status": "Completed",
                "description": "Sensing and actuation electronics for a dialysis-monitoring prototype: nine sensor types plus pump control.",
                "fullDescription": "Project internship with the Nephrocare India and National Institute of Technology Silchar joint programme (Jun – Aug 2025), electronics team under Dr. Koushik Guha. I built the sensing and actuation electronics for a dialysis blood-flow monitoring prototype, integrating nine sensor types with motor-pump control on Arduino and Raspberry Pi, and delivered the data-acquisition layer that the software team used for the monitoring dashboard.",
                "technologies": [
                    "Arduino",
                    "Raspberry Pi",
                    "Sensors",
                    "Instrumentation"
                ],
                "features": [
                    "Nine sensor types: pH, conductivity, turbidity, flow rate, level, current, temperature, humidity",
                    "Motor-pump control",
                    "Data-acquisition layer feeding a Firebase-backed dashboard"
                ],
                "github": "",
                "demo": ""
            },
            {
                "id": "self-balancing",
                "title": "Self-Balancing Robot",
                "icon": "fas fa-balance-scale",
                "status": "Completed",
                "description": "Two-wheeled inverted-pendulum robot on MultiWii firmware, with a custom PCB and remote control.",
                "fullDescription": "A two-wheeled self-balancing robot that keeps itself upright like an inverted pendulum, using gyroscope feedback and stepper-motor control on MultiWii firmware. Built on a custom PCB with NEMA 17 motors, Bluetooth remote control and a LiPo battery. The public build write-up reached 50K+ views.",
                "technologies": [
                    "MultiWii",
                    "Control Systems",
                    "IMU",
                    "Stepper Motors"
                ],
                "features": [
                    "Balances on two wheels using IMU feedback",
                    "Custom PCB with NEMA 17 stepper motors",
                    "Bluetooth (HC-05) remote control",
                    "Battery powered, compact MDF frame"
                ],
                "github": "https://github.com/jayInnovates/self-balancing-robot",
                "demo": "https://youtube.com/shorts/ZbVEm4NNLLs"
            },
            {
                "id": "cyberdeck",
                "title": "Raspberry Pi 5 Cyberdeck",
                "icon": "fas fa-laptop",
                "status": "Completed",
                "description": "Portable rugged command station built on a Raspberry Pi 5 with a 7\" touchscreen and an OLED status display.",
                "fullDescription": "A minimalist, portable command station built on a Raspberry Pi 5 inside a rugged case, with the 7-inch Raspberry Pi touch display, a 0.96-inch OLED for boot and system info, a mini keyboard and a USB hub. It works as a fully portable development environment.",
                "technologies": [
                    "Raspberry Pi 5",
                    "Linux",
                    "Hardware build"
                ],
                "features": [
                    "Raspberry Pi 5 in a rugged case",
                    "7\" touchscreen interface",
                    "OLED with system information",
                    "Portable development environment"
                ],
                "github": "https://github.com/jayInnovates/cyberdeck-pi5-rugged",
                "demo": "https://youtu.be/hf2gpGZQ-Eo"
            },
            {
                "id": "radar",
                "title": "Arduino Radar System",
                "icon": "fas fa-satellite-dish",
                "status": "Completed",
                "description": "Ultrasonic sensor on a servo that scans an area and shows detected objects on a Processing radar display.",
                "fullDescription": "An Arduino Uno sweeps an HC-SR04 ultrasonic sensor on an SG90 servo, and a Processing sketch draws the detected objects on a radar-style screen in real time.",
                "technologies": [
                    "Arduino",
                    "Ultrasonic Sensor",
                    "Servo",
                    "Processing"
                ],
                "features": [
                    "Servo-swept ultrasonic scanning",
                    "Real-time radar visualisation in Processing"
                ],
                "github": "https://github.com/jayInnovates/arduino-radar",
                "demo": "https://youtube.com/shorts/Nq2yGhgC0b0"
            }
        ];
        
        this.init();
    }
    
    init() {
        this.createModalContainer();
        this.bindProjectCardEvents();
    }
    
    createModalContainer() {
        const modalContainer = document.createElement('div');
        modalContainer.id = 'modal-container';
        modalContainer.innerHTML = `
            <div class="modal-overlay" id="modal-overlay">
                <div class="modal-content" id="modal-content">
                    <div class="modal-header">
                        <div class="modal-title-section">
                            <i class="modal-icon"></i>
                            <h2 class="modal-title"></h2>
                        </div>
                        <button class="modal-close" id="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="modal-status">
                            <span class="status-badge"></span>
                        </div>
                        <div class="modal-description"></div>
                        <div class="modal-features">
                            <h4>Key Features</h4>
                            <ul class="features-list"></ul>
                        </div>
                        <div class="modal-technologies">
                            <h4>Technologies Used</h4>
                            <div class="tech-tags"></div>
                        </div>
                        <div class="modal-actions">
                            <a href="#" class="modal-btn github-btn" target="_blank">
                                <i class="fab fa-github"></i> View Code
                            </a>
                            <a href="#" class="modal-btn demo-btn" target="_blank">
                                <i class="fas fa-play"></i> Demo / Video
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modalContainer);
        this.bindModalEvents();
    }
    
    bindProjectCardEvents() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.addEventListener('click', (e) => {
                // Don't prevent default if clicking on project links
                if (e.target.closest('.project-link')) {
                    return; // Allow the link to work normally
                }
                e.preventDefault();
                this.openModal(this.projectData[index]);
            });
            
            card.style.cursor = 'pointer';
        });
    }
    
    bindModalEvents() {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalClose = document.getElementById('modal-close');
        
        modalClose.addEventListener('click', () => this.closeModal());
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                this.closeModal();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentModal) {
                this.closeModal();
            }
        });
    }
    
    openModal(projectData) {
        const modal = document.getElementById('modal-container');
        const modalIcon = modal.querySelector('.modal-icon');
        const modalTitle = modal.querySelector('.modal-title');
        const statusBadge = modal.querySelector('.status-badge');
        const modalDescription = modal.querySelector('.modal-description');
        const featuresList = modal.querySelector('.features-list');
        const techTags = modal.querySelector('.tech-tags');
        const githubBtn = modal.querySelector('.github-btn');
        const demoBtn = modal.querySelector('.demo-btn');
        
        // Populate modal content
        modalIcon.className = `modal-icon ${projectData.icon}`;
        modalTitle.textContent = projectData.title;
        statusBadge.textContent = projectData.status;
        statusBadge.className = `status-badge status-${projectData.status.toLowerCase().replace(' ', '-')}`;
        modalDescription.textContent = projectData.fullDescription;
        
        // Features
        featuresList.innerHTML = '';
        projectData.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
        
        // Technologies
        techTags.innerHTML = '';
        projectData.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = tech;
            techTags.appendChild(tag);
        });
        
        // Links
        githubBtn.href = projectData.github || '#';
        githubBtn.style.display = projectData.github ? '' : 'none';
        demoBtn.href = projectData.demo || '#';
        demoBtn.style.display = projectData.demo ? '' : 'none';
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.currentModal = projectData;
        
        // Animation
        setTimeout(() => {
            modal.querySelector('.modal-content').classList.add('animate');
        }, 50);
    }
    
    closeModal() {
        const modal = document.getElementById('modal-container');
        const modalContent = modal.querySelector('.modal-content');
        
        modalContent.classList.remove('animate');
        setTimeout(() => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            this.currentModal = null;
        }, 300);
    }
}

// Initialize project modals
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        window.projectModals = new ProjectModals();
    }, 1000);
});
