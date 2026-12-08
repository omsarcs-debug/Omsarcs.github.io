const views = document.querySelectorAll('.view');
const tabButtons = document.querySelectorAll('[data-view]');
const sessionStatus = document.getElementById('session-status');
const joinFeedback = document.getElementById('join-feedback');

const roleData = {
    trainer: {
        label: 'حساب مؤطر (Formateur)',
        cards: [
            {
                title: 'الأفواج والدورات التدريبية المسندة',
                desc: 'متابعة حصص PSC1، PSE1، PSE2، SST، CFAPSE، Formateur en Secourisme، بالإضافة إلى FFC وPFA وPDM.'
            },
            {
                title: 'سجل الحضور والتقييم والامتحانات',
                desc: 'تتبع حضور المشاركين والاختبارات بما فيها امتحان رعاية المسنين عبر الرابط المخصص.'
            },
            {
                title: 'المواد والملفات المرئية للتأطير',
                desc: 'الوصول السريع إلى الصور والوسائط المرئية الخاصة بالتمارين والتدخلات الميدانية.'
            }
        ]
    },
    member: {
        label: 'حساب مستخدم / متطوع',
        cards: [
            {
                title: 'ملفي التكويني وشهاداتي',
                desc: 'عرض الدورات المسجل فيها ومستوى التقدم في برامج الإسعاف والسلامة.'
            },
            {
                title: 'روابط الامتحانات الخاصة بي',
                desc: 'الدخول المباشر إلى الاختبارات المعتمدة بما فيها امتحان رعاية المسنين.'
            },
            {
                title: 'تنبيهات الأنشطة والشراكات',
                desc: 'متابعة المواعيد الميدانية مع الجمعيات ومؤسسات الرعاية بجهة الدار البيضاء سطات.'
            }
        ]
    },
    admin: {
        label: 'حساب إدارة المكتب الجهوي',
        cards: [
            {
                title: 'إدارة المؤطرين والمتطوعين',
                desc: 'تنظيم الحسابات، توزيع الأفواج، ومتابعة التقارير الإدارية بالجهة.'
            },
            {
                title: 'الشراكات والمؤسسات الشريكة',
                desc: 'التنسيق مع جمعية البداية، الجمعية المغربية للهيموفيليا، جمعية الصداقة للمعاقين فرع مولاي رشيد، جمعية الناشئة للتربية والثقافة، قرية الأطفال المسعفين، ومركز الفرصة التانية عثمان بن عفان.'
            },
            {
                title: 'الأرشيف المرئي والتواصل',
                desc: 'مراجعة المحتوى المصور وأرقام التواصل الجهوي المعتمدة.'
            }
        ]
    }
};

function showView(viewId) {
    views.forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(viewId);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('.nav-actions .tab-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.view === viewId);
    });
}

tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
});

document.getElementById('open-auth-btn').addEventListener('click', () => showView('auth-view'));
document.getElementById('switch-account-btn').addEventListener('click', () => showView('auth-view'));

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('role-select').value;
    const name = document.getElementById('user-name-input').value.trim() || 'مستخدم المنصة';
    const data = roleData[role];

    const sessionPayload = { role, name, label: data.label };
    localStorage.setItem('omsa_session', JSON.stringify(sessionPayload));
    renderSession(sessionPayload);
    showView('portal-view');
});

function renderSession(session) {
    if (!session) return;
    const data = roleData[session.role] || roleData.member;
    document.getElementById('portal-role-badge').textContent = session.label;
    document.getElementById('portal-user-title').textContent = `مرحباً ${session.name}`;
    sessionStatus.textContent = `متصل: ${session.name} (${session.label})`;

    const container = document.getElementById('portal-cards');
    container.innerHTML = data.cards
        .map(
            (item) => `
            <div class="panel">
                <h3>${item.title}</h3>
                <p style="color: var(--muted); margin-top: 8px;">${item.desc}</p>
            </div>
        `
        )
        .join('');
}

document.querySelectorAll('.media-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.media-filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        document.querySelectorAll('#media-grid .media-card').forEach((card) => {
            card.style.display = cat === 'all' || card.dataset.cat === cat ? 'block' : 'none';
        });
    });
});

document.getElementById('join-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('join-name').value.trim();
    const track = document.getElementById('join-track').value;
    joinFeedback.textContent = `تم تسجيل طلب "${fullName}" في مسار (${track}) لدى المكتب الجهوي لجهة الدار البيضاء سطات.`;
    e.target.reset();
});

const savedSession = localStorage.getItem('omsa_session');
if (savedSession) {
    try {
        renderSession(JSON.parse(savedSession));
    } catch (_) {
        localStorage.removeItem('omsa_session');
    }
}