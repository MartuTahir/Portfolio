"""Render the CV in Spanish and English from one template, as A4 PDFs via headless Chrome.

Usage (from the repo root): python tools/cv/build.py
Writes public/cv/CV_Martina_Tahir_ES.pdf and _EN.pdf. Needs Chrome and pypdf (pip install pypdf).
Edit the ES / EN dicts below to update the content; keep both in step.
"""
import html, os, pathlib, subprocess, sys, tempfile

HERE = pathlib.Path(__file__).resolve().parent
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parents[1] / 'public' / 'cv'
CHROME = os.environ.get('CHROME', r"C:\Program Files\Google\Chrome\Application\chrome.exe")
TMP = pathlib.Path(tempfile.mkdtemp())

ICON = {
    'phone': '<path d="M5.6 1.8 8 4.6c.4.5.4 1.2 0 1.7L6.7 7.7a10.5 10.5 0 0 0 5.6 5.6l1.4-1.3c.5-.4 1.2-.4 1.7 0l2.8 2.4c.5.4.5 1.2.1 1.7l-1.2 1.4c-.7.8-1.8 1.1-2.8.7A16 16 0 0 1 1.9 5.8c-.4-1 0-2.1.7-2.8l1.4-1.2c.5-.4 1.2-.4 1.6 0z"/>',
    'mail': '<rect x="1.5" y="4" width="17" height="12" rx="1.5"/><path d="M2 5l8 6 8-6" fill="none" stroke="#fff" stroke-width="1.6"/>',
    'pin': '<path d="M10 1.5a6 6 0 0 0-6 6c0 4.5 6 11 6 11s6-6.5 6-11a6 6 0 0 0-6-6zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z"/>',
    'in': '<rect x="2" y="2" width="16" height="16" rx="2"/><path d="M5.5 8.5v6M5.5 5.6v.1M9 14.5v-6m0 2.6c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6v3.5" stroke="#fff" stroke-width="1.7" fill="none"/>',
    'gh': '<path d="M10 1.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.6-.2.6-.4v-1.5c-2.4.5-2.9-1-2.9-1-.4-1-1-1.3-1-1.3-.8-.5 0-.5 0-.5.9.1 1.3.9 1.3.9.8 1.3 2 .9 2.5.7.1-.6.3-.9.5-1.1-1.9-.2-3.9-1-3.9-4.2 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.3.9a8 8 0 0 1 4.2 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2.1.1 2.3.5.6.9 1.4.9 2.3 0 3.3-2 4-3.9 4.2.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A8.5 8.5 0 0 0 10 1.5z"/>',
}

ES = dict(
    lang='es', file='CV_Martina_Tahir_ES.pdf',
    summary='Desarrolladora fullstack junior (Java, Spring Boot, .NET, Angular). Participo en un proyecto integrador de microservicios de 110 estudiantes y 12 equipos, donde desarrollé el servicio de usuarios y el API gateway, y lidero el equipo de UX/UI de la plataforma. Utilizo agentes de IA y estándares de código para automatizar procesos y mejorar la productividad. Busco incorporarme a un equipo multidisciplinario donde pueda seguir creciendo profesionalmente, aportando mentalidad analítica, trabajo colaborativo y buenas prácticas.',
    contact=[('phone', '297 506 5482', None), ('mail', 'tahirmartinanicole@gmail.com', None), ('in', 'linkedin.com/in/martina-tahir', None),
             ('pin', 'Córdoba Capital, Córdoba, Argentina', None),
             ('gh', 'github.com/MartuTahir', 'personal'), ('gh', 'github.com/martinatahir', 'académico')],
    h_exp='Experiencia', h_edu='Educación', h_tech='Habilidades técnicas', h_proj='Proyectos destacados', h_soft='Habilidades blandas', h_lang='Idiomas',
    exp=[
        ('Proyecto Integrador UTN FRC — Liderazgo y coordinación', 'Córdoba | 2026 - Actualidad',
         'Coordiné mi equipo junto a un compañero y lidero el equipo nuevo de UX/UI de una plataforma educativa desarrollada por 110 estudiantes en 12 equipos de microservicios.'),
        ('Desarrollo de Software Independiente', 'Remoto | 2023 - Actualidad', 'Desarrollo proyectos personales como aplicaciones web y APIs aplicando buenas prácticas.'),
        ('Pasante — Electrotics', 'Comodoro Rivadavia, Chubut | Mayo 2024 - Noviembre 2024', 'Trabajé como pasante en tareas de instalación y mantenimiento de software y hardware de computadoras.'),
        ('Líder de equipo — Club de Robótica E.S.E.T.P n° 760', 'Comodoro Rivadavia, Chubut | 2023 - 2024', 'Lideré y participé en un equipo de trabajo en la planificación y creación de proyectos de robótica competitiva.'),
    ],
    edu=[
        ('Tecnicatura Universitaria en Programación', 'UTN FRC | En curso'),
        ('Introducción a la IA y Prompt Engineering', 'EducaciónIT | 2024'),
        ('Tecnicatura en Informática', 'E.S.E.T.P n° 760 “Guardacostas Río Iguazú” | 2021 - 2024'),
        ('Desarrollo FrontEnd React Flex', 'Coderhouse | 2022 - 2023'),
    ],
    tech=[
        ('Backend', 'Java, Spring Boot, .NET Core, .NET Framework, APIs REST, microservicios, Eureka'),
        ('Frontend', 'Angular, TypeScript, JavaScript, HTML5, CSS3, React JS, Tailwind'),
        ('Lenguajes', 'Java, C#, TypeScript, JavaScript'),
        ('Datos y mensajería', 'MySQL, SQL Server, MongoDB, Redis, Apache Kafka, Flyway'),
        ('Seguridad y resiliencia', 'JWT/JWKS, OAuth (GitHub), segundo factor, rate limiting, circuit breakers, patrón outbox, OpenAPI'),
        ('Herramientas', 'Git, GitHub, Inteligencia Artificial (MCPs, Skills, Agents)'),
    ],
    projects=[
        ('Plataforma de educación gamificada', 'Proyecto integrador UTN FRC | 2026 - Actualidad', [
            ('Backend — servicio de usuarios (Spring Boot, MySQL, Redis, Kafka)', [
                'Usuarios y perfiles con roles y permisos, estados de cuenta y registro diferenciado; segundo factor, sesiones con access/refresh tokens y recuperación de contraseña.',
                'Activación por email, invitaciones, vinculación opcional con GitHub (OAuth) y avatares en Garage.',
                'Auditoría y eventos con patrón outbox sobre Apache Kafka; migraciones con Flyway y registro en Eureka.']),
            ('Backend — API gateway', [
                'Enrutamiento a microservicios registrados en Eureka y validación centralizada de JWT con JWKS, con controles de sesión, estado de cuenta y audiencia de tokens de servicio.',
                'Rate limiting, circuit breakers, reintentos selectivos, timeouts, bulkheads y respuestas de fallback.',
                'Trazabilidad de requests, propagación controlada de identidad, OpenAPI y errores estandarizados.']),
            ('Frontend — liderazgo del equipo de UX/UI (Angular)', [
                'Organización por dominios con Signals, carga diferida y librería compartida de componentes y tokens visuales.',
                'Flujos de cursos y comisiones, onboarding, autenticación, chat, notificaciones y administración.']),
            ('IA y automatización', [
                'Estandarización de agentes de IA entre equipos (AGENTS.md, presets de ESLint y Prettier, Harness, Marketplace de skills y plugins, CI gates con GitHub Actions).']),
        ]),
        ('Sistema de administración de cine', None, [(None, [
            'API REST en .NET para gestión de productos y entradas, con endpoints CRUD e integración con SQL Server.',
            'Arquitectura en capas y aplicación de patrones de diseño.'])]),
        ('Sistema de gestión de pedidos en restaurante', None, [(None, [
            'API REST en .NET para productos, pedidos, carrito y cola de pedidos en tiempo real, con MongoDB y Redis.',
            'Arquitectura en capas y aplicación de patrones de diseño.'])]),
    ],
    soft=['Liderazgo', 'Trabajo en equipo', 'Pensamiento analítico', 'Proactividad', 'Comunicación', 'Resolución de problemas'],
    langs=[('Español', 'nativo'), ('Inglés', 'intermedio')],
)

EN = dict(
    lang='en', file='CV_Martina_Tahir_EN.pdf',
    summary="Junior full-stack developer (Java, Spring Boot, .NET, Angular). I'm part of a 110-student, 12-team microservices capstone project, where I built the users service and the API gateway, and I lead the platform's UX/UI team. I use AI agents and coding standards to automate processes and improve productivity. I'm looking to join a multidisciplinary team where I can keep growing professionally, bringing an analytical mindset, collaboration and good practices.",
    contact=[('phone', '+54 297 506 5482', None), ('mail', 'tahirmartinanicole@gmail.com', None), ('in', 'linkedin.com/in/martina-tahir', None),
             ('pin', 'Córdoba Capital, Córdoba, Argentina', None),
             ('gh', 'github.com/MartuTahir', 'personal'), ('gh', 'github.com/martinatahir', 'academic')],
    h_exp='Experience', h_edu='Education', h_tech='Technical skills', h_proj='Featured projects', h_soft='Soft skills', h_lang='Languages',
    exp=[
        ('UTN FRC Capstone Project — Leadership and coordination', 'Córdoba | 2026 - Present',
         'I coordinated my team together with a teammate and lead the new UX/UI team of an educational platform built by 110 students across 12 microservice teams.'),
        ('Independent Software Development', 'Remote | 2023 - Present', 'I build personal projects such as web applications and APIs, applying good practices.'),
        ('Intern — Electrotics', 'Comodoro Rivadavia, Chubut | May 2024 - November 2024', 'Intern in computer software and hardware installation and maintenance.'),
        ('Team Leader — Robotics Club, E.S.E.T.P n° 760', 'Comodoro Rivadavia, Chubut | 2023 - 2024', 'Led and took part in a team planning and building competitive robotics projects.'),
    ],
    edu=[
        ('University Technical Degree in Programming', 'UTN FRC | In progress'),
        ('Introduction to AI and Prompt Engineering', 'EducaciónIT | 2024'),
        ('Technical Degree in Computing', 'E.S.E.T.P n° 760 “Guardacostas Río Iguazú” | 2021 - 2024'),
        ('FrontEnd Development React Flex', 'Coderhouse | 2022 - 2023'),
    ],
    tech=[
        ('Backend', 'Java, Spring Boot, .NET Core, .NET Framework, REST APIs, microservices, Eureka'),
        ('Frontend', 'Angular, TypeScript, JavaScript, HTML5, CSS3, React JS, Tailwind'),
        ('Programming languages', 'Java, C#, TypeScript, JavaScript'),
        ('Data & messaging', 'MySQL, SQL Server, MongoDB, Redis, Apache Kafka, Flyway'),
        ('Security & resilience', 'JWT/JWKS, OAuth (GitHub), two-factor authentication, rate limiting, circuit breakers, outbox pattern, OpenAPI'),
        ('Tools', 'Git, GitHub, Artificial Intelligence (MCPs, Skills, Agents)'),
    ],
    projects=[
        ('Gamified education platform', 'UTN FRC capstone project | 2026 - Present', [
            ('Backend — users service (Spring Boot, MySQL, Redis, Kafka)', [
                'Users and profiles with roles and permissions, account states and differentiated sign-up; two-factor authentication, sessions with access/refresh tokens and password recovery.',
                'Email activation, invitations, optional GitHub (OAuth) linking and avatars on Garage.',
                'Auditing and events with the outbox pattern over Apache Kafka; Flyway migrations and Eureka registration.']),
            ('Backend — API gateway', [
                'Routing to Eureka-registered microservices and centralized JWT validation with JWKS, with session, account-state and service-token audience checks.',
                'Rate limiting, circuit breakers, selective retries, timeouts, bulkheads and fallback responses.',
                'Request tracing, controlled identity propagation, OpenAPI and standardized errors.']),
            ('Frontend — UX/UI team lead (Angular)', [
                'Domain-based structure with Signals, lazy loading and a shared library of components and design tokens.',
                'Course and class-group flows, onboarding, authentication, chat, notifications and administration.']),
            ('AI and automation', [
                'Standardized AI agents across teams (AGENTS.md, ESLint and Prettier presets, Harness, skills and plugins marketplace, CI gates with GitHub Actions).']),
        ]),
        ('Cinema management system', None, [(None, [
            'REST API in .NET for managing products and tickets, with CRUD endpoints and SQL Server integration.',
            'Layered architecture and design patterns.'])]),
        ('Restaurant order management system', None, [(None, [
            'REST API in .NET for products, orders, cart and a real-time order queue, with MongoDB and Redis.',
            'Layered architecture and design patterns.'])]),
    ],
    soft=['Leadership', 'Teamwork', 'Analytical thinking', 'Proactivity', 'Communication', 'Problem solving'],
    langs=[('Spanish', 'native'), ('English', 'intermediate')],
)

e = html.escape


def icon(name):
    return f'<svg viewBox="0 0 20 20" fill="#111">{ICON[name]}</svg>'


def page(d):
    contact = ''.join(
        f'<li>{icon(i)}<span>{e(t)}{f" <em>({e(n)})</em>" if n else ""}</span></li>' for i, t, n in d['contact'])
    exp = ''.join(f'<div class="item"><div class="row"><b>{e(t)}</b><small>{e(w)}</small></div><p>{e(x)}</p></div>' for t, w, x in d['exp'])
    edu = ''.join(f'<div class="item"><b>{e(t)}</b><p>{e(w)}</p></div>' for t, w in d['edu'])
    tech = ''.join(f'<div class="item"><b>{e(t)}</b><p>{e(x)}</p></div>' for t, x in d['tech'])
    proj = ''
    for t, w, groups in d['projects']:
        proj += f'<div class="proj"><h3>{e(t)}</h3>' + (f'<small>{e(w)}</small>' if w else '')
        for g, bullets in groups:
            proj += (f'<h4>{e(g)}</h4>' if g else '') + '<ul>' + ''.join(f'<li>{e(b)}</li>' for b in bullets) + '</ul>'
        proj += '</div>'
    soft = ''.join(f'<span class="chip">{e(s)}</span>' for s in d['soft'])
    langs = ''.join(f'<p><b>{e(a)}</b> {e(b)}</p>' for a, b in d['langs'])
    css = (HERE / 'cv.css').read_text(encoding='utf-8')
    return f'''<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8"><title>Martina Tahir — CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=block" rel="stylesheet">
<style>{css}</style></head><body>
<header><h1>MARTINA TAHIR</h1><p>{e(d['summary'])}</p></header>
<ul class="contact">{contact}</ul>
<section><h2>{e(d['h_exp'])}</h2>{exp}</section>
<div class="cols"><aside><section><h2>{e(d['h_edu'])}</h2>{edu}</section><section><h2>{e(d['h_tech'])}</h2>{tech}</section></aside>
<section class="main"><h2>{e(d['h_proj'])}</h2>{proj}</section></div>
<div class="foot"><section><h2>{e(d['h_soft'])}</h2><div class="chips">{soft}</div></section><section class="langs"><h2>{e(d['h_lang'])}</h2>{langs}</section></div>
</body></html>'''


for d in (ES, EN):
    src = TMP / f"cv_{d['lang']}.html"
    src.write_text(page(d), encoding='utf-8')
    out = (OUT / d['file']).resolve()
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000',
                    f'--print-to-pdf={out}', src.as_uri()], check=True, capture_output=True)
    # ATS and file managers read the author and title from metadata; Chrome only sets the title.
    from pypdf import PdfReader, PdfWriter
    w = PdfWriter(clone_from=PdfReader(out))
    w.add_metadata({'/Title': 'Martina Tahir — CV', '/Author': 'Martina Tahir',
                    '/Subject': 'Curriculum vitae' if d['lang'] == 'es' else 'Resume', '/Lang': d['lang']})
    with open(out, 'wb') as f:
        w.write(f)
    print('wrote', out)
