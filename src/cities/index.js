/* Registre des villes.
   Pour ajouter une ville : copier _modele.js dans ce dossier, le remplir, puis l'ajouter à CITIES.
   L'ordre de CITIES est l'ordre des boutons et l'ordre de l'enquête. */
import aquarium from './aquarium.js';
import labo from './labo.js';
import restaurant from './restaurant.js';
import pirate from './pirate.js';
import sousmarin from './sousmarin.js';
import piscine from './piscine.js';
import gymnase from './gymnase.js';
import theatre from './theatre.js';
import hotel from './hotel.js';
import hopital from './hopital.js';
import supermarche from './supermarche.js';
import biblio from './biblio.js';
import village from './petit-repere.js';
import grid from './geome-ville.js';
import radial from './etoile.js';
import coastal from './port-courbe.js';
import medieval from './vieux-bourg.js';
import zero from './ile-zero.js';
import rives from './deux-rives.js';
import pytha from './pythagoria.js';
import gradin from './mont-gradin.js';
import butte from './butte-carree.js';
import hameau from './hameau.js';
import chemins from './quatre-chemins.js';
import chantier from './chantier.js';
import farwest from './farwest.js';
import jardin from './jardin.js';
import lune from './lune.js';
import marche from './marche.js';
import minigolf from './minigolf.js';
import ruines from './ruines.js';
import vignoble from './vignoble.js';
import foret from './foret.js';
import nuages from './nuages.js';
import bonbons from './bonbons.js';
import abysses from './abysses.js';
import glaces from './glaces.js';
import robots from './robots.js';
import dinos from './dinos.js';
import neopolis from './neopolis.js';
import miroir from './miroir.js';
import newyork from './newyork.js';
import kheops from './kheops.js';
import traindenuit from './traindenuit.js';
import evasion from './evasion.js';
import golf from './golf.js';
import londres from './londres.js';
import taj from './taj.js';
import eiffel from './eiffel.js';
import volcan from './volcan.js';
import manoir from './manoir.js';
import tortue from './ile-tortue.js';
import mega from './megapole.js';
import foire from './foire.js';
import college from './college.js';
import plage from './plage.js';
import montagne from './montagne.js';
import chateau from './chateau.js';
import depot from './depot.js';
import desert from './desert.js';
import garage from './garage.js';
import gare from './gare.js';
import galeries from './galeries.js';
import zoo from './zoo.js';
import cirque from './cirque.js';
import aeroport from './aeroport.js';
import camping from './camping.js';
import chapiteau from './chapiteau.js';
import musee from './musee.js';
import parc from './parc.js';
import metro from './metro.js';
import jungle from './jungle.js';
import stade from './stade.js';
import temple from './temple.js';
import tresor from './tresor.js';
import totem from './totem.js';
import usine from './usine.js';
import station from './station.js';
import entrepot from './entrepot.js';
import boutique from './boutique.js';
import tour from './tour.js';
import clairiere, { clairiere0 } from './clairiere.js';
import maison from './maison.js';

export const CITIES = [hameau, chemins, village, grid, radial, coastal, medieval, zero, hotel, rives, pytha, manoir, tortue, gradin, butte, mega, foire, college, plage, montagne, chateau, garage, galeries, zoo, cirque, chapiteau, parc, camping, stade, gare, aeroport, tresor, desert, lune, marche, jardin, ruines, farwest, volcan, vignoble, minigolf, chantier, depot, biblio, supermarche, hopital, piscine, gymnase, theatre, restaurant, pirate, sousmarin, aquarium, labo, metro, musee, jungle, temple, totem, usine, station, foret, nuages, bonbons, abysses, glaces, robots, dinos, neopolis, miroir, eiffel, newyork, kheops, traindenuit, evasion, golf, taj, londres];
export const CITY_ORDER = CITIES.map(c => c.id);
/* lieux fermés du mode Aventure, la maison du détective et l'île du départ guidé : chargés comme une ville, mais hors de la grande enquête (absents de CITY_ORDER) */
export const PLACES = [entrepot, boutique, tour, maison, clairiere, clairiere0];
export const CITY_DEFS = Object.fromEntries([...CITIES, ...PLACES].map(c => [c.id, c]));
export const QUESTS = Object.fromEntries([...CITIES, ...PLACES].map(c => [c.id, c.quest]));

/* les étages d'un immeuble (game/etages.js), du plus bas au plus haut ; [0] pour tous les autres lieux */
export const floorsOf = c => (c.floors ? Array.from({ length: c.floors.max - c.floors.min + 1 }, (_, i) => c.floors.min + i) : [0]);

/* « sept », « six »… pour les textes qui parlent du nombre de villes */
export const NB_TXT = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'][CITIES.length] || String(CITIES.length);
