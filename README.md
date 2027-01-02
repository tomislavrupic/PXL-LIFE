# PXL LIFE

A cellular drum machine by Pixel Records. Two independent grids share a clock. Draw a beat on each side, let either pattern evolve, and move Morph to blend the rhythms and drum settings. Each deck has eight drum voices. Nine pedals process the mix.

[Play in your browser](https://tomislavrupic.github.io/PXL-LIFE/play.html) · [Download AU and VST3 for Mac](https://github.com/tomislavrupic/PXL-LIFE/releases/download/v0.4.0/PXL-LIFE-0.4.0-macOS-arm64.zip) · [Installation guide](https://tomislavrupic.github.io/PXL-LIFE/#install)

## Deck modes and drum modulation

In the web player, **Mode** beside Help switches both decks between Sequencer, Catnip Clash, Watch Cats, Game of Life and [Reaction Diffusion](https://tomislavrupic.github.io/PXL-LIFE/clash/#diffusion). All five use the same drum controls.

**Mode → Pixel Glitch** reacts to sudden drum fills, strong returns after a break and line clears in Watch Cats. The grids stay clear for the first two bars. Panic keeps the fast animation and waits at least eight bars between appearances. Beat waits at least twelve. Both need a fresh event. Choose Off to keep the grids clear. Drawing takes priority, and playable Clash matches always keep both boards visible. The web player remembers your choice.

Drag the **BPM** digits up or down to change the tempo. Hold Shift for fine adjustment. Click **Loop** to cycle between 8, 16, 32 and 64 steps. Shift-click reverses direction. New web sessions start with the center A/B sequencer on. Saved patches keep their routing settings.

Pick a drum on either deck. **Cut** adjusts that instrument’s low-pass cutoff. Open bypasses the filter. Select **Mod** to draw 16 steps for Tune, Cutoff, Level, Decay, Pan or Odds. Draw above or below center to offset the knob. Right-drag erases. Tune snaps to semitones. Add a synced LFO using shape, cycle length in steps and signed depth. The dots show the combined offset. Each drum hit takes its settings at the start of the step. **Off** bypasses a lane, **Clear** resets it, and **Kit** goes back to the drum kit controls. Each instrument on A and B has independent lanes, saved with the patch.

**Reaction Diffusion** runs a pair of Gray–Scott simulations. Draw into either field or choose Spots, Maze, Coral or Waves. Feed replenishes the first chemical and Kill removes the second. Bright dots mark the concentrations that drive the drum grid. Time changes the update interval. Reseed scatters new colonies. Keep Beat copies the two grids into held patterns.

The two modulation panels open automatically in Reaction Diffusion. Each drum reads the chemical concentration on its own row at the current column. The ten bars show the row, with the current column in gold. Select a drum and a target, then adjust the blue **RD Depth** slider. Positive values raise the parameter and negative values lower it. Tune and Cutoff are connected by default. **RD Off** bypasses the field for that drum while keeping its steps and LFO. The depths are saved with the patch. The field only runs in Reaction Diffusion.

## [Play Catnip Clash](https://tomislavrupic.github.io/PXL-LIFE/clash/)

Press **C** or click a cat to turn the two pattern decks into a falling-block duel. The tempo, routing, kits and pedals stay live. Play against Plasma or a second player. Fill eight cells in a row to clear it on the next beat. First to eight lines wins. Use **Keep Beat** to bring your boards back to the drum machine.

Carbon uses A and D to move, W to rotate, S to lower and Space to drop. Plasma uses the arrow keys and Enter. In solo mode either set works. You can also tap the controls. Press P to pause or Esc to return to the rack.

[**Watch the cats**](https://tomislavrupic.github.io/PXL-LIFE/clash/#watch) · Press Start for a hands-free duel. The cats keep score across automatic rematches. **Take Over** lets you play as Carbon mid-round.

[**Conway’s Game of Life**](https://tomislavrupic.github.io/PXL-LIFE/clash/#life) · Draw or erase on either board. Try a glider, a spaceship, random cells or your own rack pattern. The two 10 × 10 grids wrap at the edges. Three live neighbors create a cell. Two or three keep it alive. Empty grids stay empty. **Time** sets the interval between generations. Pause for **+1 Gen**, or **Reseed** to restore your last drawing. **Keep Beat** turns both colonies into held drum patterns.

## First play

Press Space in the browser or start your DAW transport. Drawing on a grid holds that pattern. Turn on **Evolve** to let it change again. Try **A Only** and **B Only** to compare the decks, then drag **Morph**. Click a colored pedal name to open its controls.

## 16-step A/B sequencer

The web player starts with **Seq On** and **Seq + Kit**. Paint the center strip or click **Random** to change the pattern. The corner icon opens larger pads. **Mono** selects one deck per step. Switch to **Poly** to layer both decks or leave a rest. **Seq + Kit** follows each deck’s sound. **Seq Only** switches rhythms and lets Morph blend the sounds. Turn the strip off to return to manual Morph without losing your steps.

For offline browser use, choose **Download offline web app** on the [PXL LIFE page](https://tomislavrupic.github.io/PXL-LIFE/) and open the saved HTML file in desktop Chrome. The web app includes its artwork, BLOOD WebAssembly engine, demos and third-party notices.

## Mac plug-ins

The [release](https://github.com/tomislavrupic/PXL-LIFE/releases/latest) includes the signed, notarized AU and VST3 instruments for Apple Silicon, macOS 15 or later. Use the Mac ZIP under release assets. The automatically generated source archives contain the website and browser instrument.

## Demos

All three recordings use only PXL LIFE and its own effects. Choose **Demo** in the rack for Hot Circuit (128 BPM), Moon Jelly (96 BPM) or [Pixel Riot](https://tomislavrupic.github.io/PXL-LIFE/play.html#demo=pixel-riot) (160 BPM). [Watch Pixel Riot](https://tomislavrupic.github.io/PXL-LIFE/pixel-riot.mp4) draw a bolt, a heart and a cat on the sequencer. Load the drawings from either pattern menu to edit them.

The site uses [Unbounded](Unbounded-OFL.txt).
