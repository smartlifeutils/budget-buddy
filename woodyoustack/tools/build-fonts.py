"""Makes the site's three web fonts from the game's fonts: Latin letters only, WOFF.

  <python with fontTools> tools/build-fonts.py <path of the WoodYouStack repo>

fontTools is in the game repo's Tools/localization/.venv.
"""
import pathlib
import shutil
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

src = pathlib.Path(sys.argv[1]) / "Assets/_Game/Art/Fonts"
out = pathlib.Path(__file__).resolve().parent.parent / "assets/fonts"
TEXT = [*range(0x20, 0x7F), *range(0xA0, 0x100), 0x10C, 0x10D, 0x160, 0x161, 0x17D, 0x17E, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x20AC, 0x2192]
for name, to in (("WoodYouStackDisplay", "wys-display"), ("Baloo2-SemiBold", "baloo2-600"), ("Baloo2-Bold", "baloo2-700")):
    font = TTFont(src / f"{name}.ttf")
    options = subset.Options()
    options.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp"]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    options.drop_tables += ["DSIG"]
    cut = subset.Subsetter(options)
    cut.populate(unicodes=TEXT)
    cut.subset(font)
    font.flavor = "woff"
    font.save(out / f"{to}.woff")
    print(to, (out / f"{to}.woff").stat().st_size // 1024, "KB")
for licence in ("LilitaOne-OFL.txt", "Baloo2-OFL.txt"):
    shutil.copy(src / licence, out / licence)
