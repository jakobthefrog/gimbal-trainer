# Gimbal Trainer: project brief

A personal, offline mobile app that teaches Jakob to master his Hohem iSteady MT3 Pro with his Canon EOS R5, from first unlock to advanced moves.

How to read this brief:

- **Required** = Jakob asked for it. Don't drop or change it without asking.
- **Proposed** = a suggestion to start from. Change freely if there is a better way.
- **Verify** = not confirmed. Check it against the source before it goes into a lesson.

## 1. Gear

| Item | Detail |
|---|---|
| Gimbal | Hohem iSteady MT3 Pro |
| Camera | Canon EOS R5 |
| Lens | 24-105mm f/4, used about 99% of the time. Nothing heavier. |
| Second camera | Google Pixel 9a |

## 2. Required features

1. **Sections from beginner to advanced.**
2. **Gimbal basics first.** Short chapters on the gimbal itself: every lock and unlock, what each axis does, how it is balanced. The goal is mastery of the thing in his hands.
3. **Shot lessons.** Simple shots first, then advanced. Each covers how to do it and when it is used, with a video of the finished effect.
4. **R5 settings in every lesson.**
5. **Detachable remote chapters.** How to use it and what each gimbal mode does.
6. **Photography chapters.** Using the gimbal for stills and what that makes possible.
7. **Completion stamps or badges** for each lesson.
8. **Quick reference shot library** for use in the field.
9. **Balance profiles.** Save the balance numbers for each axis, per camera (R5 and phone), so he never has to rebalance from scratch.
10. **3D gimbal model** where the reference numbers on each axis are clearly readable.
11. **Works fully offline**, with videos and animations stored on the device.

### Rules for every chapter (required)

- Short
- Teaches one lesson
- Has one clear end result
- Suggests when and how to use the knowledge

## 3. Decisions to settle first

Ask Jakob these before writing code:

1. **iPhone or Android, and which model?** **Answered: Android, Google Pixel 9a.** This decides the build approach and the phone balance profile.
2. **How should it be installed?** **Answered: offline web app (PWA).** Proposed: an offline web app added to the Home Screen (PWA). It is the quickest to build and needs no app store. Go native (for example Expo / React Native) if on-device storage for videos or saved data proves unreliable.
3. **Which R5 frame rates does he normally shoot?** He shoots under both 50 Hz and 60 Hz lighting, so mains flicker differs. **Answered: 25 fps.**

## 4. App structure (proposed)

Four tabs, designed for one-handed use outdoors:

- **Learn:** chapters by section, with progress and badges
- **Shots:** searchable field library, filtered by difficulty, mode and use
- **Balance:** saved profiles and the 3D model
- **Me:** badges earned and Jakob's own clips

### Lesson screen

1. End result (looping clip)
2. When to use it
3. Gimbal setup: mode and locks
4. R5 settings card
5. How to do it: animation plus 3 to 5 steps
6. Common mistakes
7. Practice task with a clear pass condition
8. Mark complete and earn the badge

### Shot card (field library)

One screen, no scrolling if possible: clip or animation, gimbal mode, R5 settings, three key steps, when to use it. Large text and high contrast for sunlight, and tap targets that work in cold weather.

## 5. Chapter outline (proposed)

**A. Know your gimbal**
1. The parts and their names
2. Tilt, roll and pan: what each axis does
3. Motor locks and arm levers: two different things
4. Folding and unfolding safely
5. Mounting the R5
6. Balancing tilt
7. Balancing roll
8. Balancing pan
9. Final balance check and power on
10. Mounting and balancing the phone
11. Saving a balance profile

**B. The remote and modes**
1. Attaching, detaching and pairing the remote
2. Pan Follow
3. Pan and Tilt Follow
4. POV
5. Custom and all-axis lock
6. Sport
7. Inception
8. AI tracking with the built-in camera
9. Which mode for which shot

**C. First shots (beginner)**
1. How to walk smoothly
2. Static hold
3. Push in
4. Pull out
5. Pan
6. Tilt reveal
7. Side tracking
8. Follow from behind

**D. Building skills (intermediate)**
1. Lead shot, walking backwards
2. Orbit
3. Foreground reveal
4. Low angle and handle positions
5. Rise and descend
6. Parallax slide
7. Vertical shooting
8. Slow motion movement

**E. Advanced**
1. Inception roll
2. Whip pan transition
3. Matched-movement transitions
4. Dolly zoom
5. Hyperlapse
6. One continuous take
7. Planning a full sequence

**F. Photography**
1. Gimbal as a standing support
2. Low and overhead angles
3. Panoramas
4. Timelapse, static and moving
5. Slow shutter handheld: what it can and cannot do

For section F and hyperlapse/timelapse, verify which functions the MT3 Pro actually offers.

## 6. Balance profiles

Fields per profile (proposed, except the axis numbers, which are required):

- Name and camera
- Lens, and the focal length it was balanced at (the 24-105 extends as it zooms)
- Quick-release plate position
- Accessories attached, such as a filter or microphone
- Orientation: horizontal or vertical
- **Tilt, vertical and horizontal position**
- **Roll position**
- **Pan position**
- One photo per arm
- Notes and date

Start with two empty profiles: **R5 + 24-105 f/4** and **Phone**. Never pre-fill the numbers with guesses.

Using a profile: show the numbers in balancing order, then a check for each axis. Saved numbers should get close, with a small final adjustment.

Include export and import, so the profiles survive a lost phone or a cleared browser.

## 7. 3D model

- A **simplified gimbal in our own styling**, not a replica of Hohem's design and without its branding.
- Must match the real thing in function: axis arrangement, direction of movement, position of locks and levers, and the scales.
- Rotate freely. Tap an axis to zoom in on its lock and an enlarged, high-contrast scale.
- Show the saved position for the selected profile on each scale.
- Show Jakob's own close-up photo beside each axis.
- Proposed: Three.js, built from simple shapes and bundled locally.

No ready-made 3D model of the MT3 Pro turned up in a search on 26 December 2026.

**Build the scales only from Jakob's photos.** Use a clear "photo needed" placeholder until then. Never invent scale numbers.

## 8. Video and animation

- **How-to steps:** animations showing the camera path, and Jakob's movement, from above or the side.
- **End results:** short stock clips whose licence allows bundling in an app. Record source and licence for each one in `media/CREDITS.md`.
- **Own clips (proposed):** let Jakob replace any example with his own footage.
- Don't download or bundle YouTube videos.
- Compress for phones and keep clips to about 5 to 10 seconds. Track the total size.
- If no suitable clip exists, ship the animation and mark the clip as missing.

## 9. Confirmed facts about the MT3 Pro

From the official manual:

- Has separate **motor locks** (tilt, roll, pan) and **arm levers** (roll, pan)
- Balancing order: tilt vertical, tilt horizontal, roll, pan
- A fine-tuning knob moves the camera forward and back
- Unlock all three axes before powering on
- Modes: Pan Follow (PF), Pan and Tilt Follow (PTF), POV, Custom, Sport (S), Inception (ICP). All Lock is Custom with all three axes disabled.
- Standby pauses the axes while the gimbal stays on
- The remote has a 1.4-inch touchscreen and a joystick. It pairs and charges when attached, and must be switched on separately when detached.
- Phone clamp takes widths of 58 to 98 mm, horizontal or vertical
- Weight about 1,070 g without the tripod

From the Fstoppers review:

- Payload up to 2.5 kg
- The roll arm has a numbered scale. The reviewer found a practical limit around the 3.1 mark.
- The touchscreen has a balance indicator showing which axis is off
- The remote works as a live view up to 10 m away, but its framing differs from the camera's

### Verify

- Whether the tilt and pan arms have numbered scales, and in what units. The manual doesn't mention scales.
- Exactly how each axis behaves in each mode, especially Sport and Inception
- Which R5 functions work through the camera control cable (check Hohem's compatibility list)
- Unfolded size: the manual says 378 mm, the review says 338 mm
- Whether Jakob has the standard MT3 Pro or the Kit, since the accessories differ

## 10. R5 settings (starting points, verify each)

Check these against Canon's R5 manual and Jakob's own tests before they go into lessons:

- **Shutter:** about double the frame rate for natural motion blur, for example 1/50 at 25 fps
- **Mains flicker:** match the shutter to the local lighting, 50 Hz or 60 Hz
- **Slow motion:** a high frame rate, slowed down in the edit
- **Focus:** Servo AF with subject detection for moving subjects
- **Stabilisation:** test with lens and body stabilisation on and off, since they can interact with the gimbal
- **Zoom:** keep the focal length fixed during a shot, because zooming shifts the balance
- **Colour:** Jakob shoots log for his travel videos, so lessons should include exposure for log
- **Daylight:** an ND filter is usually needed for wide apertures at a slow shutter. Rebalance after fitting it.

## 11. What Jakob needs to provide

Photos of the gimbal:

- [ ] Straight-on close-up of every number scale, sharp enough to read each marking
- [ ] Each motor lock and arm lever, open and closed
- [ ] Whole gimbal from the front, back, left and right
- [ ] The same views with a ruler in the frame
- [ ] The remote, attached and detached
- [ ] Balanced with the R5 and 24-105 f/4
- [ ] Balanced with the phone

Information:

- [ ] Length of each arm in millimetres
- [ ] Balance numbers for the R5 and for the phone
- [x] Phone model: Pixel 9a
- [x] Standard MT3 Pro

Put the photos in `reference/photos/` and the manual PDF in `reference/`.

## 12. Build order (proposed)

1. **Skeleton:** the four tabs, offline storage, lesson and badge system
2. **Balance profiles:** useful from day one, no media needed
3. **One finished lesson:** "Push in", complete with animation, settings and badge. Stop and get Jakob's approval on the format before making more.
4. **Sections A and B**
5. **3D model,** once the photos are in
6. **Section C and the shot library**
7. **Sections D, E and F**

Keep lesson content in data files, separate from the code, so chapters can be added or corrected easily.

### Done when

- Everything opens and plays in airplane mode, after a full restart
- Balance profiles and badges survive closing the app and restarting the phone
- Every lesson follows the chapter rules in section 2
- No unverified number or gimbal function is presented as fact

## 13. Sources

- MT3 Pro manual v1.1 (working link): https://m.media-amazon.com/images/I/B1BTeWVrVRL.pdf
- MT3 Pro manual (dead link, December 2026): https://www.turascandinavia.com/storage/AC513527F354E17DA54C2CD6B6C55C95A67D1907FEC4FB6A476CF1A04EA8845D/9d3b757d447043669e742a663a12efda/pdf/media/7e9fff5ff2554c5681c7d80de9f60743/772326_MANUAL_EN.pdf
- Hohem MT3 series manuals and video tutorials: https://www.hohem.com/tutorial/mt3series
- Hohem compatibility list: https://www.hohem.com/compatibility
- Fstoppers review: https://fstoppers.com/reviews/hohem-isteady-mt3-and-mt3-pro-review-one-gimbal-rule-them-all-900138
