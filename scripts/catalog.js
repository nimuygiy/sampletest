/** 365 unique daily entries: banner copy + design/art article seeds. */

const MONTHS = [
  {
    month: 1,
    theme: "Beginnings & Grids",
    days: [
      ["The First Grid", "A calendar is the oldest interface that cuts time into cells.", "When the Julian calendar gave way to the Gregorian, the arrangement of dates became a treaty between power and astronomy. The first cell of a year is not an empty slot. It is a declaration of the rhythm still to come.", "If you look at the grid first, a day becomes information. If you look at the day first, the grid becomes a tool.", "Write one line about what you want this cell to keep."],
      ["The Bauhaus Door", "In 1919 a school in Weimar rewrote the hierarchy of craft.", "Walter Gropius opened the Bauhaus to collapse the wall between fine art and applied art, and to let form follow use. The workshop was both classroom and factory.", "To open a door is not only to announce a style. It is to make a method public.", "Find one tool you used today whose purpose arrived before its decoration."],
      ["Black Square", "Malevich painted the end of painting as a painting.", "Shown in Petrograd in 1915, the Black Square stopped representation and treated painting itself as the subject. A simple plane can hold the largest question.", "Emptiness is not surrender. It is a change of density.", "Look at an unmarked area on a screen and ask what job it is doing."],
      ["The Ethics of the Grid", "Swiss typography tried to arrange information fairly.", "Josef Muller-Brockmann and designers in Zurich and Basel placed photographs, type, and margins on a mathematical grid. Objectivity was an attitude, not a costume.", "A well-built grid does not raise a voice. It keeps content from getting lost.", "Trace the alignment lines of the screen in front of you."],
      ["The Heat of Type", "Metal type turned letters into repeatable objects.", "Gutenberg's alloy type compressed the time of copying and changed the speed of reading. When the same letter met the page with the same pressure, knowledge became a reproducible thing.", "Repetition can erase personality, and it can also make reading a public act.", "Notice how size and leading affected a sentence you read today."],
      ["Margin as Material", "In East Asian painting, empty space is not background. It is where breath stays.", "The unpainted field in a landscape sends mountain and water farther away. It resembles modernist white space, but the silence has a different reason.", "Leaving a margin is not making less. It is stopping with more precision.", "Remove one line from something you made and see what remains."],
      ["One Sheet on the Street", "The street is the fastest exhibition hall.", "Late nineteenth-century lithographic posters by Cheret and Toulouse-Lautrec turned night streets into fields of color. One sheet announced a show, a product, and the speed of the city at once.", "An image that must be read from far away uses a different grammar from a sentence read up close.", "Summarize one sign you pass today as if it were a poster."],
      ["Point, Line, Plane", "Kandinsky turned the smallest units of form into a textbook.", "In Point and Line to Plane he described pictorial elements as forces rather than moods. A point is tension, a line is direction, a plane is territory.", "Return to the basic units and a complex image becomes a sum of choices.", "Sketch what remains if you keep only points, lines, and planes."],
      ["The Ethics of a Chair", "A good chair is a small building that explains the body.", "From Thonet's bentwood to Breuer's tubular steel, objects for sitting record industrial and domestic change with unusual honesty.", "Furniture is not ornament. It designs the posture of a day.", "Notice how the seat you are using treats your body."],
      ["The Name of a Color", "A color is named before it is fully seen.", "In Interaction of Color, Josef Albers taught that the same hue changes with its neighbors. Color is a relation, not an isolated value.", "Choosing a palette is choosing a conversation between colors.", "Watch how the color of your clothes and the nearest wall alter each other."],
      ["The First Sentence of a Photograph", "A photograph catches light and turns time into an object.", "Early images by Niepce and Daguerre needed long exposures, so motion disappeared and only stillness was allowed.", "A record looks neutral, but what it stared at for a long time is already a choice.", "Write down what a photograph you made today kept and what it erased."],
      ["Seals Before Logos", "A mark stamps both ownership and trust.", "Seals and coats of arms are older than logos. A repeated sign told a viewer, even from a distance, who had made the thing.", "Identity is not a pretty symbol. It is a promise in shorthand.", "Translate one familiar mark into the promise it is making."],
      ["The Architecture of a Book", "A book is a small building that fits in the hand.", "Cover, endpaper, text, and index act as entrance, rooms, and corridors. A well-made book designs the route before reading begins.", "Editorial design does not decorate content. It lets content walk.", "Read the contents page and endpapers of a nearby book as if they were a plan."],
      ["The Geometry of Hangul", "Hangul designs sound as diagram.", "The combination of strokes holds the shape of speech organs together with heaven, earth, and person. Few writing systems are so openly structural.", "The clearer the structure of a script, the more typography must respect it.", "Write one Hangul syllable large and study the balance of horizontal and vertical strokes."],
      ["The Route Through an Exhibition", "An exhibition is not only the hanging of works. It is the movement of a body.", "A good gallery calculates the height of looking and the speed of walking. The gap between works is a comma in the sentence.", "The fatigue of the visitor is part of the curation.", "Recall the place in a recent exhibition where your steps slowed down."],
      ["The Repeat of Pattern", "Repetition is not decoration. It is a device for memory.", "Cloth, tile, and wallpaper cover space by joining the same unit. The smaller the unit, the more it becomes a single field from far away and a rhythm up close.", "Even when pattern becomes background, it does not hide labor or rule.", "Find one repeating motif nearby and draw its unit."],
      ["Designing a Shadow", "A shadow translates form onto the ground.", "In architecture and sculpture, shadow is evidence of volume. Change the light and the same object becomes a different sentence.", "To design light is to design the side that cannot be seen.", "Watch how one object's shadow changes through the afternoon."],
      ["The Promise of an Icon", "A small picture is a fast language.", "Otl Aicher's pictograms for the Munich Olympics built a guidance system that crossed borders. A simple silhouette replaced explanation.", "The more an icon is reduced, the more agreement it requires.", "Pick one phone icon and explain why it has that shape."],
      ["The Grain of Paper", "Paper is not a neutral ground.", "Hanji, newsprint, and coated stock receive ink differently. The same letters change temperature with the grain of the sheet.", "The moment a material is chosen, half of the design is already decided.", "Read the surface of a sheet of paper with your fingertips."],
      ["The Habit of Proportion", "Beauty is often a memory of ratio.", "The golden section and the Modulor are less mysteries than relationships tested by repetition. Le Corbusier tried to make the body the ruler of architecture.", "Proportion is not a formula. It is the habit of intervals a body finds comfortable.", "Measure the aspect ratio of a screen you use often."],
      ["Night Signs", "After sunset the city turns on a different typography.", "Neon and LED signs rewrite street sentences in light. Letters made to be read become landscape at night.", "When illumination changes, the character of a typeface changes too.", "Compare one street letter by day and by night."],
      ["The Logic of a Fold", "Folding paper turns a plane into a structure.", "Origami and packaging design make volume and opening from crease lines alone. The die-cut is an invisible drawing.", "A fold is not ornament. It is the order of use.", "Unfold a box and see which actions the creases have already scheduled."],
      ["The Distance of a Portrait", "To draw a face is to decide a distance.", "Portraiture always negotiates between likeness and attitude. Draw close and the result becomes psychology. Draw far and it becomes status.", "The height of the gaze reveals the direction of power.", "Read the distance between a person in a photograph and the camera."],
      ["The Lie of a Map", "Every map is selectively accurate.", "The Mercator projection served navigation and distorted area. A map shows the world and edits the world at the same time.", "The moment information is moved onto a plane, a value judgment enters.", "Look at a familiar map and ask what was drawn large and what was drawn small."],
      ["The Wear of Craft", "The trace of a hand is not an error. It is a signature of time.", "The mingei movement found beauty in unnamed tools of daily life. Craft makers in Korea and Japan looked again at the neatness inside use.", "A surface that has been handled for years often holds more story than a perfect one.", "Find the form that wear has made on one old object."],
      ["The Force of Contrast", "A strong image is born from difference.", "Black and white, large and small, rough and smooth make each other clear. Without contrast, the eye has nowhere to stay.", "Contrast is not noise. It is a tool for hierarchy.", "Point to the strongest contrast on a screen you saw today."],
      ["The Dust of an Archive", "Storage is not a neutral warehouse.", "What is kept and what is discarded is already an edit of history. A classification system can limit or open the questions of the future.", "To design a record is to make it findable again.", "Rename the filing rule of one drawer or folder."],
      ["The Afterimage of Motion", "Animation uses the eye's faith in the gap between still frames.", "Early film made continuity from a handful of pictures each second. The eye fills the interval itself.", "Motion is not only a property of images. It is a collaboration with perception.", "Flip quickly through a sequence and watch what action appears."],
      ["Order on the Table", "Tableware designs a daily rite.", "White porcelain, steel, and wooden spoons change not only the temperature of food but the speed of the table. The design of daily tools is the most repeated aesthetic.", "The more often an object is used, the more its form becomes an attitude.", "Look at the heights and intervals of objects on today's table."],
      ["The End of the First Month", "When a month accumulates, a calendar becomes a record.", "A tear-off calendar turns time into matter by removing one day at a time. Remaining sheets and fallen sheets are visible together.", "Design arranges the future. A record reads the arrangement after it has passed.", "Write down one image from this month that stayed in the eye."],
      ["Back to the First Cell", "A returning date sends the same question back in a different light.", "The cycle of a calendar is not the straight line of progress. The same weekday and the same number hold different contents each year.", "Form repeats. Content is entered again each time.", "Ask whether today's banner can remain as tomorrow's record."]
    ]
  },
  {
    month: 2,
    theme: "Type & Paper",
    days: [
      ["The Foot of a Serif", "A serif is not ornament. It is the ending of a stroke.", "A common account traces serifs to the cut of a chisel in Roman inscriptions. The small foot steadies a line and helps the eye keep moving.", "Detail disappears from far away and reveals attitude up close.", "Enlarge the stroke endings of a text face."],
      ["The Sans-Serif Declaration", "Letters with decoration removed resemble the speed of the modern city.", "Nineteenth-century industrial signs and twentieth-century modernism treated sans-serif as the face of clarity. Helvetica sits at the peak of that myth.", "A typeface that looks neutral still carries the desire of its time.", "Listen to the tone sans-serif gives a nearby notice."],
      ["Leading in Body Text", "Reading breathes between lines more than between letters.", "If leading is tight, sentences become a block. If it is loose, the eye loses the path. Good body text respects the stride of the eye.", "The kindness of typography is decided mostly in spacing.", "Imagine the leading of the text you are reading opened by one step."],
      ["The Task of Hangul Text", "Hangul is dense inside its square frame.", "Hangul body text has more strokes than Latin text, so size, width, and tracking matter with special force. When counters clog at small sizes, reading tires quickly.", "A different script asks for a different ethics of setting.", "Read a Hangul paragraph aloud and notice where the eye stops."],
      ["The Lean of Italic", "A slant is both emphasis and another voice.", "Italic came from the speed of handwriting. In body text it marks quotation and nuance. Inside the same family, a change of posture changes the tone.", "Emphasis is not shouting. It is changing the grain.", "Find a slanted phrase and see how it alters meaning."],
      ["The Place of a Caption", "Small type can decide the direction of an image.", "One line under a photograph places what is seen inside a frame of interpretation. Without a caption the image stays more open. With one, it is read faster.", "Explanation is not a supplement. It is editing.", "Attach two different captions to the same image."],
      ["The Map of a Contents Page", "A contents page is the first interface of a book.", "The length of chapter titles and the alignment of page numbers announce the scale of the contents in advance. A good contents page keeps the reader from getting lost.", "The design of finding builds trust before the main text does.", "Read a contents page as if it were an app menu."],
      ["The Ethics of a Footnote", "Small type under the text is a place of responsibility.", "A footnote stores sources and side paths. It keeps a door open for checking without blocking the main reading.", "Trust grows from small evidence more than from a loud voice.", "Check the source of one claim you read today."],
      ["Margins of the Page", "The edge of a book is where the hand stays.", "If the inner margin is tight, text is swallowed by the binding. If the outer margin is tight, the book feels airless. Format is a compromise between reading and carrying.", "A margin is not leftover paper. It is space for use.", "Open a book and notice where the thumb lands."],
      ["The Size of a Title", "A title is both the door of the content and sometimes the whole expression.", "A title that is too large swallows the text. A title that is too small hides the entrance. Hierarchy is a matter of role more than of size.", "If the first line makes a promise, the rest must keep it.", "Read only a headline, imagine the article, then compare."],
      ["The Pressure of Letterpress", "Printing is a record of force.", "Letterpress leaves a slight impression in the sheet. Unlike the flatness of digital output, physical pressure gives letters a sense of touch.", "When the medium changes, the body of the letter changes.", "Place a printed letter beside a screen letter and feel the difference."],
      ["The Slip of Risograph", "The charm of risograph is not perfect registration.", "The edge that appears when spot colors drift slightly is the breath of the machine. Small publishers and art books have learned to love that accident again.", "Error can be the signature of a process.", "Look for misregistration at the edge of overlapping colors."],
      ["Newspaper Columns", "Multiple columns are a way to seat many reports on one sheet.", "A narrow newspaper column makes the eye move in short steps, while a headline builds hierarchy from a distance. Density is the character of the medium.", "Layout designs the speed of reading.", "Split a long text into two columns and notice the change."],
      ["The Order of a Dictionary", "A dictionary stacks knowledge as an architecture of alphabet.", "The weight of a headword, the abbreviation of a part of speech, and the italic of an example all help search. The driest book is often the most precise information design.", "An order that is easy to search is a quiet form of hospitality.", "Take apart the layers of one dictionary entry."],
      ["The Margin of a Letter", "A handwritten letter arrives first as the attitude of the paper.", "Rules and margins slow the speed of writing. Unlike digital input, a sheet of paper allows the trace of correction.", "A medium sets the speed of thought.", "Write a short sentence by hand."],
      ["The Promise of a Cover", "A cover hides the contents and announces them at the same time.", "A good cover does not summarize the plot. It opens a door of atmosphere. The spine alone must identify the book on a shelf.", "A first impression is not a summary. It is a form of invitation.", "Guess the speed of a book from its cover alone."],
      ["The Breath of Calligraphy", "Handwriting keeps time in the pressure of a stroke.", "Brush and pen record pause and flow as they happen. The same letter changes form with the writer's breath.", "Perfect uniformity and the rhythm of a hand are different kinds of beauty.", "Feel where force enters the strokes of your own name."],
      ["Variable Type", "One file can hold many weights and widths.", "A variable font changes form continuously along axes. Letters can adjust to screen size and user settings.", "A flexible format asks for more responsibility, not less.", "Set the same sentence thin and bold and watch the impression change."],
      ["The Courtesy of Line Breaks", "Rules of wrapping protect reading.", "Korean and English typesetting both keep certain marks from starting or ending a line. Small rules protect the dignity of a sentence.", "Invisible rules often work the longest.", "Look for an awkward break in a paragraph."],
      ["Quotation Marks", "Quotation marks borrow another person's voice for a moment.", "Quotation can borrow authority or keep distance. The shape of the mark changes with language and publishing culture.", "A precise mark makes responsibility clear.", "Name the owner of a sentence you quoted today."],
      ["Page Numbers", "A number is a coordinate inside a book.", "A running head keeps the reader from getting lost, and a blank page lets a chapter breathe. Small numbers make a long text navigable.", "A finding device lasts longer when it stays quiet.", "Become aware of your place in a text as a number."],
      ["The Density of Ink", "Black that is too heavy swallows the paper.", "Body black that is slightly softer than absolute black is often easier to read for a long time. On print and screen alike, density is tied to fatigue.", "Clarity and comfort are always in negotiation.", "Lower the screen brightness one step and see how the text looks."],
      ["Setting a Translation", "Translation is not only a move of sentences. It is a move of the page.", "When the type and margins of an original must enter another writing system, the same atmosphere has to be made by different means.", "To carry across is not to copy. It is to set again.", "Imagine how a translated cover and text block changed the attitude of the original."],
      ["Small Publishing", "A small print run gives experiment room.", "Independent publishing and zines choose density of voice over scale of distribution. A stapler can become an editorial office.", "The smaller the scale, the more clearly decisions show on the face of the work.", "Turn through a thin booklet from start to finish."],
      ["The Weight of Paper", "Basis weight is read first by the fingertips.", "A heavy sheet makes a reader want to keep it. A thin sheet makes a reader turn quickly. Weight implies the speed of the contents.", "The choice of matter changes the attitude of reading.", "Hold two books and compare their weight."],
      ["The Typographic Poster", "Letters alone can be enough of an image.", "When type is enlarged, meaning and form stand in front together. A typographic poster binds reading and looking into one act.", "Letters can become landscape beyond information.", "Enlarge a short sentence until it fills the screen."],
      ["The Red Pen of Proof", "Correction is part of design.", "Proof marks are a shared language among editor, designer, and author. Small signs catch typos and awkward spacing.", "Finish comes less from first inspiration than from last attention.", "Read a sentence you just wrote aloud and revise it."],
      ["The Page of an E-book", "On a screen, the reader resets the format.", "The moment type size and background change, the fixed page of the publisher becomes a fluid stream. Accessibility becomes a condition of design.", "Good digital text allows adjustment more than control.", "Change the type size on the device you are reading."]
    ]
  },
  {
    month: 3,
    theme: "Color & Light",
    days: [
      ["The Saturation of Spring", "When the season turns, the average saturation of the city changes.", "The yellow-green of new leaves and the leftover gray of winter share one frame. Color announces time before the calendar does.", "A palette may be borrowed from nature, but the choice still belongs to the designer.", "Name three colors outside the window."],
      ["The Tension of Complements", "Facing colors make each other clearer.", "Red and green, blue and orange vibrate when placed side by side. Complementary contrast is one of the oldest devices for catching the eye.", "Tension should be used when needed and softened where a person must stay.", "Find a complementary pair and change their areas."],
      ["The Temperature of Gray", "Gray is not one thing.", "Blue-gray and yellow-gray change the climate of a room. A field that looks neutral often holds a faint hue.", "Neutrality is not the absence of color. It is color held in restraint.", "Compare two nearby grays."],
      ["The Warning of Fluorescent Color", "Fluorescent color shines even in daylight.", "Safety vests and the lime of the early web force attention. A conspicuous color can be courtesy or noise.", "An accent is most precise when its area is small.", "Ask whether the loudest color on a screen is truly the most important information."],
      ["The Angle of Light", "The same color becomes a different material under a different angle of light.", "Morning side-light reveals texture. Noon overhead light flattens color. Photography and exhibition design both calculate this difference.", "Look at light before choosing color.", "Compare one object by a window and under an indoor lamp."],
      ["The Depth of Navy", "Dark blue remembers night, uniform, and ink at once.", "Navy has often been used as a color of both authority and calm. When its area grows, a space appears deeper.", "Dark color gives weight, and it can also hide detail.", "Test which letter color reads best on a navy field."],
      ["Kinds of White", "White is different on every paper and every wall.", "Warm white and cool white hold a work differently. The wall color of a gallery is an invisible act of curation.", "A ground color is a silent participant.", "Compare two white surfaces in the same room."],
      ["The Time of a Gradient", "When color changes slowly, time becomes visible.", "A sunset and an early digital background both used gradients to make depth. If the steps show, the result becomes machine. If they join, it becomes air.", "A transition depends less on its ends than on the density of its middle.", "Watch how sky color changes at the horizon."],
      ["Light on Black", "A dark ground turns a small light into an event.", "Night stages and darkroom prints gain focus by spending light carefully. Black is not only background. It is a lighting device.", "If darkness is not feared, emphasis becomes easier.", "Turn off one lamp and see what the remaining light chooses."],
      ["The Distance of Pastel", "Pale color is soft up close and disappears from far away.", "Pastel feels kind, but if contrast is weak, information blurs. This palette has to be designed with accessibility in mind.", "Softness and clarity have to be designed together.", "Check the contrast of type on a pale ground."],
      ["The Courage of Primaries", "Primary colors are not children's colors. They are colors of decision.", "Mondrian and De Stijl used red, yellow, and blue as the structure of a plane. Simple color can build a complex balance.", "A limited palette makes composition stricter.", "Divide a small screen using only three primaries."],
      ["Earth Color", "The colors of the ground move more slowly than fashion.", "Ochre, ink, and indigo come from materials. The unevenness of natural dye stains time and place together.", "The color of a material has a depth that is hard to imitate.", "Find the colors of soil, wood, and stone nearby."],
      ["The History of Purple", "Purple was once a color of power.", "Tyrian purple was hard to obtain, and so it became a color of rank. After synthetic dye, purple became common, but a trace of mystery remained.", "The meaning of a color changes with the scarcity of its material.", "Notice where purple is used today."],
      ["Signal Red", "Red is the fastest sentence for stop.", "In traffic and warning systems, red announces danger first. The same color becomes warmth at a festival.", "Context completes the meaning of a color.", "Read what action a nearby red mark is asking for."],
      ["The Reassurance of Green", "Green can mean passage, growth, and a waiting screen at once.", "Natural green and interface green make different promises. If one color carries too many meanings, the signal blurs.", "Color as sign lives by consistency.", "Find devices with a green light and compare their meanings."],
      ["The Color of Shadow", "Shadow is closer to the complement of ambient light than to black.", "Impressionist painters drew shadows in violet and blue. Observation defeated habit.", "To draw what is seen, first doubt what you think you see.", "Observe the actual color of a shadow in sunlight."],
      ["Night Mode", "A dark screen tries to protect the night eye.", "Dark mode is not only taste. It is a design for a condition of use. Not every kind of content reads better on a dark ground.", "A mode is a condition before it is an aesthetic.", "Check whether the brightness of the screen matches the room."],
      ["Metallic Reflection", "Gold and silver are less colors than events of light.", "Metallic ink and foil appear and vanish with angle. Flat printing has long imitated volume this way.", "Reflection refuses a fixed color.", "Watch how a shiny surface changes with your gaze."],
      ["The View of Color Blindness", "Not everyone sees the same palette.", "If information is separated by color alone, the screen closes for some users. Shape, pattern, and label have to help color.", "Inclusive color is not a restriction. It is the completion of design.", "Switch a screen to grayscale and see whether the information remains."],
      ["Pigment on a Wall", "The color of an old wall changes with time.", "Pigments in fresco and dancheong respond to light and damp and lose their first saturation. Restoration returns color and adds interpretation.", "Conservation is an act of imagining an earlier moment.", "Guess the former color of a faded surface."],
      ["The Color Rendering of a Lamp", "The same pigment becomes a different color under a different bulb.", "A lamp with poor color rendering distorts hue. Museums and shops treat this number as important.", "Choosing light is choosing to show color honestly.", "Check how clothing color looks under the lamps at home."],
      ["Transparent and Translucent", "Overlapped planes make a new color.", "Glass, hanji, and acrylic let the color behind them pass and make depth. Transparency is not absence. It is a state of relation.", "If overlap is designed, the number of colors increases.", "Place one translucent material over another color."],
      ["One Brand Color", "Some colors call a company before a name does.", "A particular red or blue becomes a proper noun after long repetition. Ownership of color is also a legal question.", "A consistent color builds memory, and it becomes empty if it loses context.", "Recall a brand color you can recognize from far away."],
      ["Seasonal Palettes", "Fashion and interiors renew a color agreement each season.", "A trend color looks like personal taste and is also an industrial forecast. A palette is a language of the market.", "Knowing a fashion also gives the freedom not to follow it.", "Observe which colors appear often this year."],
      ["The Tones of Ink", "Ink makes depth with one color.", "Ink painting adjusts density with the amount of water. A restrained palette can reveal the force of form.", "Limitation does not impoverish expression. It concentrates it.", "Make a small drawing with only the tones of one color."],
      ["Neon Night", "Neon is a line that turns gas into light.", "City neon draws the outline of night, and when it goes dark only the tube remains. On and off are two states of the design.", "A line drawn in light has a different face from its daytime form.", "Imagine one night sign switched off."],
      ["Spot Color in Print", "Spot color lays down hues that process inks struggle to imitate.", "A brand's own color, a fluorescent, or a metal becomes accurate as a spot color. Cost rises, and responsibility for color becomes clear.", "Accurate color is both technique and promise.", "Look for a printed color that feels unusually exact."],
      ["The Gamut of a Screen", "Not every device shows the same color.", "sRGB and Display P3 can express different ranges. Design has to assume real screens, not an ideal monitor.", "Color does not live only in a file. It appears on a device.", "Compare the same image on two screens."],
      ["Reflection After Spring Rain", "A wet surface deepens color.", "Asphalt and tile after rain gain saturation and reflection. Weather is the color grade of the city.", "When the environment changes, the same design becomes another work.", "Compare street color on a wet day and a dry day."],
      ["A Day of Light", "The color temperature of a day moves from morning to night.", "Between cool morning light and warm evening light, the impression of a room changes. A lighting designer calculates this passage.", "Time is the largest lighting designer.", "Look at the same place once in the morning and once in the evening."],
      ["The Hand That Chooses Color", "What remains at the end is not theory. It is a choice.", "A palette is only a reference. On the screen, color is decided again. Eye and context are the final proof.", "Good color arrives as atmosphere before explanation.", "Write down the mood made by one color you chose today."]
    ]
  }
];

const MORE = [
  {
    month: 4,
    theme: "Posters & Streets",
    titles: [
      ["The First Sheet on the Street", "A poster is a medium read while walking."],
      ["The Speed of Lithography", "Fast printing filled the night of the city."],
      ["Propaganda Posters", "An image can become a tool of persuasion."],
      ["Film Posters", "One sheet announces two hours."],
      ["The Night of a Performance", "A poster opens a stage that has not yet arrived."],
      ["The Wall of Protest", "Paper on the street becomes public speech."],
      ["Travel Posters", "A place is traveled first as an image."],
      ["Typographic Streets", "Signs are the body text of a city."],
      ["An Old Wall", "Layered posters become an accidental collage."],
      ["A City of Pictograms", "Picture signs guide the way."],
      ["The Side of a Bus", "A moving plane becomes a billboard."],
      ["The Subway Car", "A short glance reads a poster."],
      ["Election Bills", "A face and a number share one sheet."],
      ["Exhibition Posters", "An image that arrives before the work."],
      ["Silkscreen", "A pierced mesh lets color pass."],
      ["Large Letters", "The ethics of a size that can be read from far away."],
      ["Photographic Posters", "One frame stands in for a message."],
      ["Illustrated Posters", "A drawn world summarizes reality."],
      ["The Empty Poster", "A field left blank can speak louder."],
      ["Serial Posters", "Several sheets become one sentence."],
      ["High Signs", "Letters placed high become landscape."],
      ["Stickers", "A small attachment occupies a surface."],
      ["Weather on the Wall", "Rain and sun redesign the print."],
      ["Public Guidance", "Kind information keeps a person from getting lost."],
      ["Shop Glass", "Letters on a transparent plane."],
      ["Festival Flags", "Cloth is read while the wind moves it."],
      ["The Back of a Poster", "The place where it was pasted leaves a trace."],
      ["The Desire to Collect", "Street images enter the interior."],
      ["The Forbidden Wall", "A surface that cannot be posted still carries a message."],
      ["A Month of Streets", "The city pastes a new sheet every day."]
    ]
  },
  {
    month: 5,
    theme: "Craft & Hands",
    titles: [
      ["The Memory of the Hand", "A tool remembers the shape of a hand."],
      ["The Circle of the Wheel", "Rotation turns clay into a vessel."],
      ["The Flow of Glaze", "Surface is decided inside fire."],
      ["The Grid of Weaving", "Warp and weft make a plane."],
      ["The Knot", "Binding makes structure."],
      ["The Grain of Wood", "The direction of wood decides strength."],
      ["The Strike of Metal", "Repeated blows open a form."],
      ["The Breath of Glass", "Hot material needs breath."],
      ["The Fiber of Hanji", "A lifted sheet holds light."],
      ["Embroidery", "Thread finishes a picture slowly."],
      ["Lacquer", "Many layers make depth."],
      ["The Basket", "Weaving makes use."],
      ["The Angle of a Blade", "A cutting tool decides the plane."],
      ["The Stitch", "Invisible stitches hold a garment."],
      ["The Foot of a Vessel", "The treatment of the base speaks the dignity of a bowl."],
      ["The Handle", "The place of grip is the start of use."],
      ["The Aesthetics of Repair", "A mended trace extends a life."],
      ["Workshop Dust", "The workspace is part of the work."],
      ["The Time of Apprenticeship", "Skill stays in the body through repetition."],
      ["The Eye of Mingei", "The neatness of unnamed objects."],
      ["Textile Pattern", "Repeat on cloth wraps the body."],
      ["The Grain of Leather", "Time softens a surface."],
      ["Carving Stone", "Taking away leaves a form."],
      ["Paper Craft", "A thin material gains structure."],
      ["The Tool Wall", "Hung tools are the language of work."],
      ["Temperature", "Material shows a different character with heat."],
      ["Finish", "The last touch decides the impression."],
      ["The Wound of Use", "A used object gains a new form."],
      ["Slow Making", "Choosing density over speed."],
      ["From Hand to Hand", "Craft is knowledge that is passed on."],
      ["A May Workshop", "To make is to lend time to form."]
    ]
  },
  {
    month: 6,
    theme: "Photography & Looking",
    titles: [
      ["The Frame", "A photograph cuts the world."],
      ["Exposure", "The amount of light decides time."],
      ["Focus", "The sharp place becomes the center of the story."],
      ["Depth of Field", "A blurred ground sends the subject forward."],
      ["Black and White", "When color is removed, structure remains."],
      ["Street Photography", "Chance becomes composition."],
      ["Portrait Photography", "Borrowing another person's face."],
      ["Landscape Photography", "Place becomes the protagonist."],
      ["Documentary Photography", "An image that wants to be evidence."],
      ["Directed Photography", "A made moment is still a photograph."],
      ["Macro", "Going close opens another world."],
      ["Wide Angle", "A wide view holds relations."],
      ["Telephoto", "Pulling the far near compresses space."],
      ["The Shutter", "The mechanical eye that cuts a moment."],
      ["The Darkroom", "An unseen image appears slowly."],
      ["The Digital Sensor", "Light becomes number."],
      ["Retouching", "A photograph is rewritten after it is taken."],
      ["Archive Photographs", "An old image questions the present."],
      ["The Family Album", "Private pictures become history."],
      ["Press Photography", "One frame becomes public memory."],
      ["Fashion Photography", "Clothes and bodies are edited as image."],
      ["Architectural Photography", "Space is translated onto a plane."],
      ["Night Shooting", "Scarce light makes atmosphere."],
      ["Sequence", "Time is broken into several frames."],
      ["The Self Image", "The person who takes and the person who is taken become the same."],
      ["Surveillance and Looking", "A camera can be protection and power."],
      ["The Photobook", "Sequence makes a new story."],
      ["A Photograph Without a Caption", "When explanation is absent, the image stays more open."],
      ["The Blurred Photograph", "An image that looks like failure can keep feeling."],
      ["June Light", "A long day makes a long shadow."]
    ]
  },
  {
    month: 7,
    theme: "Architecture & Space",
    titles: [
      ["The Threshold", "Space begins at the moment of crossing."],
      ["The Column", "A vertical member shares weight."],
      ["The Window", "A hole in a wall admits light and looking."],
      ["The Stair", "Height is translated into steps."],
      ["The Roof", "A covering form answers climate."],
      ["The Courtyard", "An emptied yard becomes the center of a house."],
      ["The Corridor", "Movement becomes the grammar of space."],
      ["The Square", "Emptiness allows gathering."],
      ["The Alley", "A narrow path makes the intimacy of a city."],
      ["The Facade", "The face of a building meets the street."],
      ["The Section", "A cut plane reveals inner order."],
      ["Honest Material", "When structure becomes surface."],
      ["Concrete", "The trace of formwork becomes expression."],
      ["Glass Architecture", "Transparency asks the boundary again."],
      ["The Eave of a Hanok", "Shadow regulates the season."],
      ["The Maru", "A raised floor admits wind."],
      ["The Module", "A repeated unit makes a large order."],
      ["Circulation", "Human movement is the skeleton of a plan."],
      ["Acoustics", "Space is designed in sound as well."],
      ["Lighting Plans", "Light divides the use of a room."],
      ["Furniture Placement", "Small objects divide a large space."],
      ["Ruin", "Architecture that lost its use opens another time."],
      ["Renovation", "Remaining structure is read again."],
      ["Temporary Architecture", "A short life gives another freedom."],
      ["Exhibition Space", "The white wall pretends to be neutral."],
      ["The Library", "A house where silence and search coexist."],
      ["The Station", "Architecture for people who pass through."],
      ["The Bridge", "The act of crossing becomes form."],
      ["The Skyline", "The outline of a city is read from far away."],
      ["Summer Shade", "Architecture is also a technique for heat."],
      ["The Memory of Space", "The body remembers place first."]
    ]
  },
  {
    month: 8,
    theme: "Fashion & Body",
    titles: [
      ["The Silhouette", "Outline draws the body of an era."],
      ["Cutting", "Flat cloth becomes volume."],
      ["Pleats", "Folded cloth changes with movement."],
      ["Drape", "Falling cloth becomes sculpture."],
      ["Uniform", "The same clothes mark a role."],
      ["Workwear", "Use decides form."],
      ["The Line of Hanbok", "Curve and straight line redraw the body."],
      ["Collar and Sleeve", "Edges become the expression of a garment."],
      ["The Button", "A small part designs opening and closing."],
      ["The Zipper", "A fast fastening resembles modern speed."],
      ["The Pocket", "A small architecture inside clothes."],
      ["Shoes", "Tools that join ground and body."],
      ["The Hat", "A small architecture above the head."],
      ["Jewelry", "A small sculpture attached to the body."],
      ["Textile", "The structure of cloth makes touch."],
      ["Dyeing", "Color enters the fiber."],
      ["Pattern Making", "The drawing of a garment is made on a plane."],
      ["Fitting", "Clothes are finished on the body."],
      ["The Runway", "A walking body becomes an exhibition."],
      ["Streetwear", "Clothes on the street make new rules."],
      ["Vintage", "Past clothes dress another present."],
      ["Sustainability", "The life of a garment becomes an ethics of design."],
      ["Unisex", "Clothes ask the boundary of gender again."],
      ["Size", "Whose body is the standard body?"],
      ["The Label", "Small type inside speaks origin."],
      ["Washing", "Care decides the life of clothes."],
      ["Seasonal Clothes", "Climate edits the wardrobe."],
      ["Costume", "A role arrives first through clothes."],
      ["The Memory of the Body", "Clothes worn often remember posture."],
      ["Summer Cloth", "Thin material handles light and wind."],
      ["Editing the Wardrobe", "What is kept becomes style."]
    ]
  },
  {
    month: 9,
    theme: "Web & Screen",
    titles: [
      ["The First Homepage", "The early web was a house built by hand."],
      ["Banner Ads", "A long horizontal screen asked for a click."],
      ["The Loop of the GIF", "A short motion caught the eye."],
      ["The Hyperlink", "Blue type opened a path."],
      ["The Guestbook", "A small public square that kept the trace of a visit."],
      ["Table Layout", "The grid was the skeleton of the early web."],
      ["Background Tiles", "A small image covered the screen."],
      ["Before Web Fonts", "System faces were the voice of the screen."],
      ["The Pixel", "The smallest unit of the screen became an aesthetic."],
      ["Resolution", "The size of a device asks layout again."],
      ["Responsive Design", "One document answers many screens."],
      ["Scroll", "Vertical movement became a new way of reading."],
      ["Loading", "Waiting is part of the interface."],
      ["The Error Page", "A screen of failure also has to be designed."],
      ["Icon Sets", "A small picture stands in for a function."],
      ["Night Before Dark Mode", "Screen brightness changes the condition of use."],
      ["The Cursor", "A stand-in for the hand walks the screen."],
      ["Button States", "Press and hover make feedback."],
      ["The Form", "An input field asks for a conversation."],
      ["Navigation", "A structure that keeps a person from getting lost."],
      ["Search", "A door for finding one thing among many."],
      ["Archive Sites", "The vanished web is called back."],
      ["The Personal Home", "A time when introduction was itself the design."],
      ["Web Accessibility", "It is finished only if everyone can use it."],
      ["Motion", "Movement leads attention."],
      ["Grid Systems", "The order of the screen holds the content."],
      ["Microcopy", "A short sentence guides use."],
      ["Empty States", "The screen when there is nothing."],
      ["Notifications", "A small signal that borrows attention."],
      ["A September Screen", "Even when the season turns, the interface opens every day."]
    ]
  },
  {
    month: 10,
    theme: "Museums & Exhibitions",
    titles: [
      ["The White Wall", "The neutral cube isolates the work."],
      ["The Catalogue", "An exhibition remains as a book."],
      ["The Caption Wall", "Type on the wall becomes the entrance to a work."],
      ["Lighting Rails", "Light decides the boundary of a work."],
      ["Route Planning", "Walking becomes the sentence of an exhibition."],
      ["The Opening", "The social night of the first day opens the show."],
      ["The Collection", "The memory of a museum stacks in storage."],
      ["The Thematic Show", "A question gathers works again."],
      ["The Retrospective", "One person's time fills a room."],
      ["The Group Show", "Several voices meet in one space."],
      ["Installation", "A work occupies the whole room."],
      ["Sound Art", "The ear becomes the entrance of an exhibition."],
      ["The Video Loop", "Repeating time fills a room."],
      ["Performance", "The body becomes the material of the work."],
      ["Viewing Manners", "Distance and silence become conditions of looking."],
      ["Children's Exhibitions", "Looking from another height."],
      ["Outdoor Sculpture", "Weather becomes part of the work."],
      ["The Biennale", "A city becomes a gallery for a while."],
      ["Gallery Lighting", "The white wall of a commercial room."],
      ["Alternative Spaces", "A small room allows new experiment."],
      ["Residency", "The time of work is tied to a place."],
      ["Conservation", "Invisible work that extends the life of an object."],
      ["The Frame", "A boundary separates the work from daily life."],
      ["The Plinth", "The act of raising changes the gaze."],
      ["Catalogue Design", "The impression of a show moves onto the page."],
      ["Audio Guides", "A voice guides the looking."],
      ["The Souvenir", "The memory of a show becomes an object."],
      ["Closing", "The empty room after deinstallation waits for the next show."],
      ["Looking Again", "The same work looks different on another day."],
      ["An Autumn Gallery", "Season changes the speed of looking."],
      ["The Image That Remains", "One scene that stays after leaving the show."]
    ]
  },
  {
    month: 11,
    theme: "Hangul & Korean Design",
    titles: [
      ["The Design of Hunminjeongeum", "A rare script whose letters are explained by principle."],
      ["Metal Type", "Joseon type advanced the copying of knowledge."],
      ["Vertical Hangul", "A body of reading that once flowed from top to bottom."],
      ["The Turn to Horizontal Setting", "When direction changed, the page changed too."],
      ["Hangul on Signs", "Street letters become the expression of a city."],
      ["The Color of Minhwa", "Pictures of daily life remained in strong color."],
      ["Dancheong", "The surface of architecture becomes pattern."],
      ["Bojagi", "Pieces of cloth hold both use and motif."],
      ["White Porcelain", "A restrained form that lasted."],
      ["Buncheong", "A free surface made by clay and slip."],
      ["Hangul Typography", "Modern setting for a square-frame script."],
      ["Beyond the Square Frame", "Experimental Hangul that asks structure again."],
      ["Magazine Design", "The face of an era gathers on a cover."],
      ["Korean Film Posters", "A Hangul title stands with the image."],
      ["Olympic Graphics", "The face of a nation designed as signs."],
      ["Subway Signs", "Public information makes a city readable."],
      ["The Proportion of a Hanok", "The measure of wood becomes the rhythm of space."],
      ["The Madang", "Emptiness becomes the center of daily life."],
      ["Ondol", "Heat in the floor made a culture of dwelling."],
      ["The Craft Movement", "Beauty found again in tools of daily life."],
      ["Publishing Culture", "The form of a book makes a culture of reading."],
      ["Independent Bookshops", "A small room becomes a map of taste."],
      ["Public Art", "A work on the street meets daily life."],
      ["Media Facades", "A building becomes a night screen."],
      ["Letters on Hangul Day", "To commemorate a script is to look at it again."],
      ["Local Color", "The material of a place becomes the start of design."],
      ["Market Signs", "The language of daily life becomes the most honest typography."],
      ["Packaging", "The first impression of an object is decided on paper."],
      ["Commemorative Stamps", "A small sheet carries the image of an era."],
      ["A November Record", "The design of a year is slowly put in order."]
    ]
  },
  {
    month: 12,
    theme: "Records & Archives",
    titles: [
      ["The Act of Keeping", "A record is a reply to disappearance."],
      ["Classification", "Order begins the moment a name is given."],
      ["The List", "Keeping is complete only if it can be found."],
      ["The Box", "A container protects the life of its contents."],
      ["The Label", "Small type keeps a person from getting lost."],
      ["The Photo Box", "Private images become a family archive."],
      ["The Film Can", "The material of a medium sets the conditions of keeping."],
      ["Digital Backup", "The easier copying becomes, the more care it needs."],
      ["Metadata", "Data about data opens search."],
      ["Oral History", "A voice becomes a document."],
      ["The Diary", "The record of a day becomes the history of a person."],
      ["Notes on a Calendar", "A short line beside a date holds time."],
      ["The Scrapbook", "A pasted surface becomes a map of taste."],
      ["Collecting", "The act of gathering makes new meaning."],
      ["Discarding", "Throwing away is also part of an archive."],
      ["Restoration", "A damaged record is made readable again."],
      ["Copying", "The relation of original and copy is unsettled."],
      ["Opening", "An open record invites new interpretation."],
      ["Closing", "A closed record still has a reason to exist."],
      ["Library Shelves", "A classification number becomes the route of knowledge."],
      ["Museum Storage", "An unseen room holds the visible exhibition."],
      ["Web Archives", "A vanished page is called again."],
      ["Voice and Photograph", "Different records complete one scene."],
      ["The Timeline", "A design that arranges time on one line."],
      ["The Index", "A list at the end opens a path back to the beginning."],
      ["Annotation", "Added writing keeps the original writing alive."],
      ["The Colophon", "At the end of a book, the responsibility of making appears."],
      ["The Cover of a Year", "An ending prepares the form of the next beginning."],
      ["The Last Banner", "An opened day folds into a record."],
      ["Year-End Sorting", "Separating what to keep from what to set down."],
      ["The Next Cell", "When the calendar ends, the question continues into the next year."]
    ]
  }
];

const LAYOUTS = ["stars", "burst", "comic", "photo", "chrome", "rainbow", "globe", "herd", "car", "gift", "mail", "pixel", "neon", "news", "warn", "ie", "three", "arrow", "badge", "night"];
const PALETTES = [
  ["#ffffff", "#000080", "#ff0000", "#111111"],
  ["#ffff00", "#0000cc", "#ff0000", "#111111"],
  ["#00ffff", "#000066", "#ffff00", "#111111"],
  ["#ff00aa", "#ffff00", "#00ff00", "#111111"],
  ["#000080", "#ffffff", "#ffcc00", "#111111"],
  ["#c0c0c0", "#000000", "#0000ff", "#111111"],
  ["#ff6600", "#ffffff", "#000000", "#111111"],
  ["#006600", "#ffff00", "#ffffff", "#111111"],
  ["#800000", "#ffff99", "#ffffff", "#111111"],
  ["#000000", "#00ff00", "#ff00ff", "#111111"],
  ["#87ceeb", "#000080", "#ff0000", "#111111"],
  ["#ffb6c1", "#8b0000", "#ffffff", "#111111"],
  ["#330066", "#ff66cc", "#ffff66", "#111111"],
  ["#003300", "#ccff66", "#ffffff", "#111111"],
  ["#111111", "#f4f4f4", "#d0ff02", "#111111"],
  ["#cc0000", "#fff4c2", "#ffff00", "#111111"]
];
const CTAS = ["Click Here!", "CLICK HERE!", "click here", "Click here to enter!", "Best viewed!", "FREE!", "GO!", "ENTER"];
const URLS = [
  "Best viewed with Netscape 4.0",
  "Click here! www.dailybanner.2027",
  "Optimized for 800x600",
  "www.dailybanner.2027",
  "studio.v1c3.note"
];

function expandShort(month, theme, index, title, dek) {
  const day = index + 1;
  const angles = [
    "Look at form first and use follows. Look at use first and form becomes restrained.",
    "An impression read from far away and a detail felt up close carry different responsibilities.",
    "Inside repeated daily life, this subject works as a standard of judgment rather than as decoration.",
    "Even when materials and tools change, the place where looking stays moves surprisingly slowly.",
    "Good work leaves a gap in which a viewer can discover something without more explanation."
  ];
  return {
    title,
    dek,
    body: [
      `${dek} The subject for ${month}/${day}, "${title}", is one entrance into ${theme}. In design and art this question appears less as a surface of fashion than as a choice about what to make visible and what to set back.`,
      `${angles[index % angles.length]} If you look again at nearby images and objects through "${title}", arrangement, proportion, and attitude appear inside familiar scenes.`,
      `Before you close today's banner, find one example of ${title} and write it down. As records accumulate, this calendar becomes a visual notebook for the year rather than a list of impressions.`
    ].join("\n\n"),
    category: theme,
    source: "Daily Banner 2027 design and art notes",
    url: ""
  };
}

function expandFull(month, theme, index, row) {
  const [title, dek, fact, look, prompt] = row;
  return {
    title,
    dek,
    body: [fact, look, prompt].join("\n\n"),
    category: theme,
    source: "Daily Banner 2027 design and art notes",
    url: ""
  };
}

export function buildCatalog() {
  const entries = [];
  for (const block of MONTHS) {
    block.days.forEach((row, index) => {
      entries.push({ month: block.month, day: index + 1, theme: block.theme, ...expandFull(block.month, block.theme, index, row) });
    });
  }
  for (const block of MORE) {
    block.titles.forEach((row, index) => {
      entries.push({ month: block.month, day: index + 1, theme: block.theme, ...expandShort(block.month, block.theme, index, row[0], row[1]) });
    });
  }
  entries.sort((a, b) => a.month - b.month || a.day - b.day);
  return entries.map((entry, i) => {
    const palette = PALETTES[i % PALETTES.length];
    const date = `2027-${String(entry.month).padStart(2, "0")}-${String(entry.day).padStart(2, "0")}`;
    const layout = LAYOUTS[i % LAYOUTS.length];
    return {
      ...entry,
      date,
      banner_slogan: entry.title.toUpperCase(),
      banner_cta: CTAS[i % CTAS.length],
      banner_kicker: `${String(entry.month).padStart(2, "0")}.${String(entry.day).padStart(2, "0")}  ${entry.theme.toUpperCase()}`,
      banner_sub: URLS[i % URLS.length],
      banner_side: entry.dek.split(" ").slice(0, 4).join(" ").toUpperCase(),
      banner_bg: palette[0],
      banner_fg: palette[1],
      banner_accent: palette[2],
      banner_ink: palette[3],
      banner_pattern: layout
    };
  });
}
