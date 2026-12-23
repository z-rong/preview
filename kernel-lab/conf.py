"""Sphinx configuration for the Linux kernel labs (Chinese) docs.

Build with:  sphinx-build -b html . _build/html     (see build.sh)
"""
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '_ext')))

project = 'Linux 内核实验中文教程'
copyright = '翻译版权属于原作者'
author = 'linux-kernel-labs-zh'

language = 'zh_CN'

# Our custom directive pack (slide / ditaa / asciicast / flat-table helpers)
extensions = ['kl_ext']

source_suffix = {'.rst': 'restructuredtext'}
master_doc = 'index'

# Keep the generated site out of its own source scan on rebuilds.
exclude_patterns = [
    '_build', '_sources', '_static', '_images', '_modules', '_ext', '_css',
    'conf.py', 'build.sh', 'requirements.txt', 'README.md',
    'Thumbs.db', '.DS_Store', '.github',
]

# ---- Theme ---------------------------------------------------------------
html_theme = 'sphinx_rtd_theme'
html_theme_options = {
    'navigation_depth': 4,
    'collapse_navigation': False,
    'titles_only': False,
    'prev_next_buttons_location': 'bottom',
}
html_static_path = ['_css']
html_css_files = ['custom.css']
html_show_sourcelink = False
html_show_sphinx = False
html_last_updated_fmt = ''

# Chinese text: do not let Sphinx mangle quotes.
smartquotes = False

# ---- Substitutions -------------------------------------------------------
# |_|  is used throughout the original source as a non-breaking-space filler
# (mostly to keep tables / inline lists from collapsing).  Some diagrams use
# |cXXX| colour tokens but those live inside literal blocks, so they need no
# definition here.
rst_prolog = r"""
.. |_| unicode:: 00A0
.. |LXR| replace:: LXR
"""
