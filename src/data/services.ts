export type Service = {
  slug: string;
  title: string;
  summary: string;
  scope: string[];
  deliverables: string[];
  considerations: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'office-network-architecture',
    title: 'Office Network Architecture',
    summary: 'Planning and configuration guidance for commercial wired and wireless networks, including segmentation, addressing, switching and documentation.',
    scope: ['Network discovery and requirements review', 'VLAN, subnet and IP addressing plans', 'Switching, Wi-Fi and firewall architecture review', 'Comms-room and rack documentation standards'],
    deliverables: ['Network architecture document', 'Logical topology and IP/VLAN schedule', 'Configuration recommendations and change plan', 'Handover notes and known limitations'],
    considerations: ['Physical installation and cabling work in India is subject to a separately agreed on-site scope.', 'For US clients, all consultancy and configuration support is delivered remotely from India; no US field installation personnel is supplied.']
  },
  {
    slug: 'business-print-fleet',
    title: 'Business Print Fleet Configuration',
    summary: 'Commercial print fleet planning and configuration guidance for device inventory, print queues, secure release and scan workflows.',
    scope: ['Fleet inventory and usage assessment', 'Queue, driver and network deployment standards', 'Secure print release and scan workflow design', 'Firmware and lifecycle planning'],
    deliverables: ['Fleet assessment and configuration plan', 'Queue and naming schedule', 'Secure print and scan workflow recommendations', 'Operations and maintenance checklist'],
    considerations: ['Hardware procurement and OEM warranty services are not included unless separately stated in a written proposal.', 'Remote delivery from India is used for US engagements.']
  },
  {
    slug: 'commercial-camera-poe',
    title: 'Commercial Camera & PoE Architecture',
    summary: 'Business-focused planning for IP camera networks, PoE capacity, network isolation, recording architecture and retention documentation.',
    scope: ['Coverage and camera placement review based on client-provided plans', 'PoE budget and switching capacity assessment', 'Camera VLAN and NVR access architecture', 'Retention, access and export procedure documentation'],
    deliverables: ['Camera network design notes', 'PoE and port schedule', 'NVR/network access recommendations', 'Operational handover checklist'],
    considerations: ['Physical mounting, cabling and electrical work must be arranged by the client with appropriately qualified local contractors.', 'For US engagements, Easy IT Setup provides remote consultancy from India and does not supply US field installation personnel.']
  }
];
