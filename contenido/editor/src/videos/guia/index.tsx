// Las pantallas del panel para la guía del revendedor (14/10/2026; el panel nuevo y el buscador, 23/10/2026): una por
// cuadro, quietas y sin subtítulos.
// Se sacan con `npx remotion still src/index.ts guia <archivo>.png --frame=N`. Son las mismas de los videos #42 y #43
// (copiadas de qr/src/app, con "DATOS DE EJEMPLO").
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {PanelRevendedor, type GuionPanel} from '../../coloz/PanelRevendedor';
import {CamaraQR, FichaCartel, PaginaCartel} from '../v43';

const BASE: GuionPanel = {escribe: -10, entrar: 100, inicio: 1000, bajarInicio: [], cliente: 2000, bajarFicha: [], resaltar: [], whatsapp: 3000, respuesta: 4000, camara: []};
const LISTA = {pegar: -10, cliente: -10, telefono: -10};

export const PANTALLAS_GUIA: [string, () => React.ReactNode][] = [
  ['login', () => <PanelRevendedor t={0} guion={BASE} desde={-10} />],
  ['cartel-sin-activar', () => <PaginaCartel t={0} />],
  ['activar-formulario', () => <FichaCartel t={0} activa={{buscar: -10, pegar: 100, cliente: 100, telefono: 100, activar: 200}} zoom={[]} />],
  ['activar-listo', () => <FichaCartel t={0} activa={{...LISTA, activar: -0.9}} zoom={[]} />],
  ['panel-inicio', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -10}} desde={-10} />],
  ['panel-clientes', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -10, bajarInicio: [[-10, 330]]}} desde={-10} />],
  ['ficha-usos', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -20, cliente: -10, bajarFicha: [[-10, 120]]}} desde={-10} />],
  ['ficha-resenas', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -20, cliente: -10, bajarFicha: [[-10, 330]]}} desde={-10} />],
  ['ficha-mensaje', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -20, cliente: -10, bajarFicha: [[-10, 1000]]}} desde={-10} />],
  ['whatsapp', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -30, cliente: -20, whatsapp: -10, respuesta: -5}} desde={-10} />],
  ['cambiar-link', () => <FichaCartel t={0} activa={{...LISTA, activar: -10}} cambio={{cambiar: -0.5, si: 100, pegar: 200, guardar: 300}} zoom={[]} />],
  ['camara-qr', () => <CamaraQR t={2} desde={0} aviso="Abrir en el navegador" />],
  // La ficha del cliente desde arriba, sin bajar (31/10/2026: el celu de "Tu panel" en coloznfc.com/revender, que se vea
  // la página entera como en el teléfono y no a mitad de página).
  ['ficha-arriba', () => <PanelRevendedor t={0} guion={{...BASE, inicio: -20, cliente: -10, bajarFicha: []}} desde={-10} />],
];

export const Guia: React.FC = () => {
  const cuadro = useCurrentFrame();
  return <AbsoluteFill style={{background: '#0E0E0C'}}>{PANTALLAS_GUIA[cuadro]?.[1]()}</AbsoluteFill>;
};
