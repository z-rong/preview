"""
kernel-lab Sphinx extension.

This RST documentation set was originally built with Sphinx + a set of
third-party / custom directives (hieroglyph slides, ditaa/asciicast, the
Linux-kernel ``flat-table``).  Those are NOT available in a plain Sphinx
install and hieroglyph does not work with modern Sphinx.

Rather than require the whole legacy toolchain (Java for ditaa, a patched
Sphinx for hieroglyph, ...), this extension provides lightweight, dependency
free stand-ins so the *documentation* renders faithfully to static HTML:

  * slide / slideconf / ifslides  -> render slide content as a callout box
  * ditaa                         -> render the ASCII-art source as a <pre> block
  * asciicast                     -> render a short "terminal recording" note
  * flat-table                    -> reuse the standard list-table engine
"""

from docutils import nodes
from docutils.parsers.rst import Directive, directives
from docutils.parsers.rst.directives.tables import ListTable


class SlideDirective(Directive):
    """``.. slide:: 标题``  -> a titled callout box containing the slide body."""

    has_content = True
    required_arguments = 0
    optional_arguments = 1
    final_argument_whitespace = True
    option_spec = {
        'inline-contents': directives.unchanged,
        'level': directives.unchanged,
        'theme': directives.unchanged,
        'autoslides': directives.unchanged,
        'class': directives.class_option,
    }

    def run(self):
        container = nodes.container(classes=['kl-slide'])
        if self.arguments:
            rub = nodes.rubric()
            rub += nodes.Text(self.arguments[0])
            container += rub
        self.state.nested_parse(self.content, self.content_offset, container)
        return [container]


class SlideConfDirective(Directive):
    """``.. slideconf::`` carries only options -> no visible output."""

    has_content = True
    required_arguments = 0
    optional_arguments = 0
    option_spec = {
        'autoslides': directives.unchanged,
        'theme': directives.unchanged,
        'level': directives.unchanged,
        'inline-contents': directives.unchanged,
    }

    def run(self):
        return []


class IfSlidesDirective(Directive):
    """``.. ifslides::`` content meant for a slide build -> keep it as a note."""

    has_content = True
    required_arguments = 0
    optional_arguments = 0

    def run(self):
        container = nodes.container(classes=['kl-ifslides'])
        self.state.nested_parse(self.content, self.content_offset, container)
        return [container]


class DitaaDirective(Directive):
    """``.. ditaa::`` ASCII-art diagram -> show the source as a <pre> block."""

    has_content = True
    required_arguments = 0
    optional_arguments = 0
    option_spec = {
        'alt': directives.unchanged,
        'scale': directives.unchanged,
        'class': directives.class_option,
    }

    def run(self):
        text = '\n'.join(self.content)
        return [nodes.literal_block(text, text, classes=['kl-ditaa'])]


class AsciicastDirective(Directive):
    """``.. asciicast:: path.cast`` -> a small terminal-recording note."""

    has_content = False
    required_arguments = 1
    optional_arguments = 0
    final_argument_whitespace = False

    def run(self):
        path = self.arguments[0]
        p = nodes.paragraph()
        p += nodes.Text('\u25b6 \u7ec8\u7aef\u5f55\u5c4f (asciicast)\uff1a')
        p += nodes.literal(path, path)
        return [p]


class FlatTable(ListTable):
    """``.. flat-table::`` shares list-table's ``* - cell`` row syntax."""

    pass


def setup(app):
    app.add_directive('slide', SlideDirective)
    app.add_directive('slideconf', SlideConfDirective)
    app.add_directive('ifslides', IfSlidesDirective)
    app.add_directive('ditaa', DitaaDirective)
    app.add_directive('asciicast', AsciicastDirective)
    app.add_directive('flat-table', FlatTable)
    return {
        'version': '1.0',
        'parallel_read_safe': True,
        'parallel_write_safe': True,
    }
