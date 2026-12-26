import type { AnchorHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from 'react';
import type { To } from 'react-router';

type Anchor = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & RefAttributes<HTMLAnchorElement>;
/** Un lien anime : className="m8-entry" fait voler le titre, className="m8-tile ..." retourne la tuile. */
export declare const M8Link: ForwardRefExoticComponent<Anchor & { to: To; state?: unknown; replace?: boolean }>;
/** Revient a la page d'avant ; `to` sert si l'on est arrive directement sur la page. */
export declare const M8Back: ForwardRefExoticComponent<Anchor & { to?: To }>;
