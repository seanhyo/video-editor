# Style

**No style yet.** Until there is one, videos get clean cuts and plain white captions (`src/style/tokens.ts`).

## Making one from a reference reel

Give Claude a Reel whose look you want ("study this style: <link or file>"). Claude:

1. Downloads it and measures it: colours, type, layout, how things move (frame by frame), pace and sound.
2. Writes a style card from `styles/TEMPLATE.md` to `styles/<name>.md` and shows you the key lines.
3. Puts the values in `src/style/tokens.ts`, builds the pieces it needs in `src/style/`, and fills in the
   sections below.

## The default style

{{the style card every video uses unless you name another, e.g. `styles/<name>.md`}}

## House rules

{{anything you want in every video whatever the style, e.g. "no emojis", "nothing covers my face"}}
