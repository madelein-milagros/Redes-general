
import { ItemType, CycleData } from './types';

export const ROADMAP_DATA: CycleData[] = [
  {
    number: 1,
    title: "Fundamentos y Soporte",
    items: [
      {
        id: "c1-1",
        title: "Soporte de Hardware y Software",
        type: ItemType.TECH,
        cycle: 1,
        description: "Fundamentos del hardware de computadoras, ensamblaje, mantenimiento preventivo y resolución de problemas de software básico."
      },
      {
        id: "c1-2",
        title: "Introducción a Cisco Packet Tracer",
        type: ItemType.TECH,
        cycle: 1,
        description: "Primeros pasos en la herramienta de simulación de redes líder en la industria."
      },
      {
        id: "cp-1",
        title: "Checkpoint: Armado de PC y Simulación Básica",
        type: ItemType.CHECKPOINT,
        cycle: 1,
        description: "Demostrar habilidades en ensamblaje físico y configuración de una red de dos nodos en Packet Tracer."
      }
    ]
  },
  {
    number: 2,
    title: "Infraestructura y Lógica de Red",
    items: [
      {
        id: "c2-1",
        title: "Conceptos básicos de redes",
        type: ItemType.TECH,
        cycle: 2,
        description: "Modelo OSI, TCP/IP, direccionamiento IPv4 e IPv6."
      },
      {
        id: "c2-2",
        title: "Fundamentos de redes",
        type: ItemType.TECH,
        cycle: 2,
        description: "Protocolos de capa de enlace, conmutación y enrutamiento estático."
      },
      {
        id: "c2-3",
        title: "Exploración de redes con Cisco Packet Tracer",
        type: ItemType.TECH,
        cycle: 2,
        description: "Simulación avanzada de topologías LAN y WAN."
      },
      {
        id: "c2-4",
        title: "Introducción al Internet de las Cosas",
        type: ItemType.TECH,
        cycle: 2,
        description: "Conceptos de digitalización y conectividad de objetos cotidianos."
      },
      {
        id: "c2-5",
        title: "Fundamentos de Python 1",
        type: ItemType.TECH,
        cycle: 2,
        description: "Bases de programación para la automatización de tareas."
      },
      {
        id: "c2-6",
        title: "Fundamentos de Linux",
        type: ItemType.TECH,
        cycle: 2,
        description: "Uso de la terminal, gestión de archivos y permisos en sistemas Unix-like."
      },
      {
        id: "cp-2",
        title: "Checkpoint: Redes SOHO y Automatización",
        type: ItemType.CHECKPOINT,
        cycle: 2,
        description: "Diseñar una red pequeña con servidor Linux y script básico de monitoreo en Python."
      }
    ]
  },
  {
    number: 3,
    title: "Sistemas, Enrutamiento y Ciberseguridad",
    items: [
      {
        id: "c3-1",
        title: "Programación Móvil para Redes",
        type: ItemType.TECH,
        cycle: 3,
        description: "Desarrollo de aplicaciones móviles que interactúan con servicios de red."
      },
      {
        id: "c3-2",
        title: "Sistemas Operativos de Código Abierto",
        type: ItemType.TECH,
        cycle: 3,
        description: "Profundización en distribuciones Linux para servidores."
      },
      {
        id: "c3-3",
        title: "Administración de Sistemas Operativos",
        type: ItemType.TECH,
        cycle: 3,
        description: "Gestión de usuarios, servicios de sistema y logs."
      },
      {
        id: "c3-4",
        title: "Protocolos de Enrutamiento",
        type: ItemType.TECH,
        cycle: 3,
        description: "RIP, OSPF, EIGRP y enrutamiento dinámico avanzado."
      },
      {
        id: "c3-5",
        title: "Matemáticas para redes",
        type: ItemType.TECH,
        cycle: 3,
        description: "Lógica binaria, álgebra booleana y cálculo de subredes complejo."
      },
      {
        id: "c3-6",
        title: "Introducción a la Ciberseguridad",
        type: ItemType.TECH,
        cycle: 3,
        description: "Amenazas comunes y principios de triada CIA."
      },
      {
        id: "c3-7",
        title: "Fundamentos de Ciberseguridad",
        type: ItemType.TECH,
        cycle: 3,
        description: "Implementación de políticas de seguridad iniciales."
      },
      {
        id: "cp-3",
        title: "Checkpoint: Infraestructura Segura",
        type: ItemType.CHECKPOINT,
        cycle: 3,
        description: "Configurar un dominio con enrutamiento dinámico y seguridad perimetral básica."
      }
    ]
  },
  {
    number: 4,
    title: "Servicios, Cloud y Metodologías",
    items: [
      {
        id: "c4-1",
        title: "Sistemas de cableado estructurado",
        type: ItemType.TECH,
        cycle: 4,
        description: "Normas TIA/EIA, ponchado de cables y diseño físico de racks."
      },
      {
        id: "c4-2",
        title: "Arquitectura de Servidores",
        type: ItemType.TECH,
        cycle: 4,
        description: "Hardware de servidor, RAID y alta disponibilidad."
      },
      {
        id: "c4-3",
        title: "Servicios de Red",
        type: ItemType.TECH,
        cycle: 4,
        description: "DNS, DHCP, HTTP, FTP, SMTP y su configuración."
      },
      {
        id: "c4-4",
        title: "Ethical Hacking",
        type: ItemType.TECH,
        cycle: 4,
        description: "Escaneo de vulnerabilidades y pruebas de penetración controladas."
      },
      {
        id: "c4-5",
        title: "AWS (Amazon Web Services)",
        type: ItemType.TECH,
        cycle: 4,
        description: "Fundamentos de nube pública y servicios EC2, S3, VPC."
      },
      {
        id: "c4-6",
        title: "Fundamentos de Scrum",
        type: ItemType.TECH,
        cycle: 4,
        description: "Metodologías ágiles para la gestión de proyectos tecnológicos."
      },
      {
        id: "cp-4",
        title: "Checkpoint: Arquitectura Híbrida",
        type: ItemType.CHECKPOINT,
        cycle: 4,
        description: "Levantar servicios locales interconectados con una VPC en AWS bajo flujo Scrum."
      }
    ]
  },
  {
    number: 5,
    title: "IoT y Redes Convergentes",
    items: [
      {
        id: "c5-1",
        title: "Programación para dispositivos IoT",
        type: ItemType.TECH,
        cycle: 5,
        description: "Uso de microcontroladores y protocolos como MQTT."
      },
      {
        id: "c5-2",
        title: "Tecnología de acceso a redes",
        type: ItemType.TECH,
        cycle: 5,
        description: "Tecnologías WAN, fibra óptica y accesos de última milla."
      },
      {
        id: "c5-3",
        title: "Seguridad Perimetral",
        type: ItemType.TECH,
        cycle: 5,
        description: "Firewalls de próxima generación, IPS/IDS y VPNs."
      },
      {
        id: "c5-4",
        title: "Administración de sistemas operativos avanzados",
        type: ItemType.TECH,
        cycle: 5,
        description: "Automatización con Ansible/Puppet y hardening de sistemas."
      },
      {
        id: "c5-5",
        title: "Redes Convergentes",
        type: ItemType.TECH,
        cycle: 5,
        description: "Voz sobre IP (VoIP) y QoS en redes multiservicio."
      },
      {
        id: "cp-5",
        title: "Checkpoint: Ecosistema IoT Seguro",
        type: ItemType.CHECKPOINT,
        cycle: 5,
        description: "Proyecto de domótica o industrial monitoreado por una red segura con VPN."
      }
    ]
  },
  {
    number: 6,
    title: "Tecnologías Emergentes y Especialización",
    items: [
      {
        id: "c6-1",
        title: "Virtualización y Cloud Computing",
        type: ItemType.TECH,
        cycle: 6,
        description: "Hipervisores (ESXi, Proxmox), contenedores (Docker) y Kubernetes."
      },
      {
        id: "c6-2",
        title: "Implementación de tecnologías emergentes",
        type: ItemType.TECH,
        cycle: 6,
        description: "SDN (Software Defined Networking) y NFV."
      },
      {
        id: "c6-3",
        title: "Interoperabilidad con Redes Industriales",
        type: ItemType.TECH,
        cycle: 6,
        description: "Protocolos SCADA, Modbus y convergencia IT/OT."
      },
      {
        id: "c6-4",
        title: "Comunicaciones Inalámbricas",
        type: ItemType.TECH,
        cycle: 6,
        description: "Wi-Fi 6, 5G y diseño de redes inalámbricas corporativas."
      },
      {
        id: "cp-6",
        title: "Checkpoint: Proyecto Final de Grado",
        type: ItemType.CHECKPOINT,
        cycle: 6,
        description: "Diseño integral de una red industrial virtualizada con salida segura a nube."
      }
    ]
  }
];
