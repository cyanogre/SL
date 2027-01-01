#!/usr/bin/env python3
"""Apunta en js/arte.js qué hojas extra e ilustraciones hay, para que el juego no pida las que faltan. Uso: python3 tools/encargo/inventario.py"""
import glob, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); n = lambda g: sorted(os.path.basename(f)[:-5] for f in glob.glob(R + g))
open(R + '/js/arte.js', 'w').write(f"// Lo escribe tools/encargo/inventario.py: no se toca a mano\nexport const CARAS = new Set({n('/retratos/*[23].webp') + n('/retratos/*[23]-h.webp')});\nexport const LAMINAS = new Set({n('/momentos/*.webp')});\n")
