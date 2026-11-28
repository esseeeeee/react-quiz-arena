# React Quiz Arena: Answers

Name: Ashton N. Ruiz    
GitHub username: esseeeeee

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because <StrictMode> runs effects twice in dev mode. Actually: 2 requests for questions.json showed up in the Network tab on refresh.
P2: B, bacause Vite sends index.html (HTML) for a missing file, so res.json() fails and goes to catch. Actually: The page showed Could not load the questions. and the Console showed a JSON error.
P3: A, because the button has a typo in the action name ('strat' instead of 'start'). Actually: Clicking Start did not show the question, and the Console showed an unknown action error for strat.
P4: A, because "A string of HTML" is wrong for question 1, so your score stays 0 / 120, your pick turns red, the right answer turns green, and the other two choices fade. Actually: Clicking "A string of HTML" kept the score at 0 / 120, made that option red, made the right option green, and faded the other two options.
P5: B, because nextRef.current is still null when you click the option, so .focus() throws a null error in the Console, while the button still shows up without focus. Actually: Clicking an option showed the Next button without focusing it, and the Console showed a null error.
P6: B, because when time runs out, status changes to 'finished', so <Timer> unmounts and React runs its cleanup function (clearInterval) to stop the timer. Actually: When the timer reached 0:00, the screen switched to the finish screen, <Timer> unmounted, and the countdown stopped because React ran the cleanup function.
P7: A, because the effect runs once on mount with a single setInterval every 1000ms (1 second), so the time drops by 1 second for each real second. Actually: Watching the timer after clicking Start showed 1 second disappearing for every real second.
P8: B, because each useLocalStorage call creates its own separate state inside that component, so updating one doesn't automatically re-render another component calling the hook. Actually: Adding a score in one place did not make another component using useLocalStorage('leaderboard', []) update right away on its own.
P9: A, because typing in the name box only changes the name, not scores, and useMemo reuses the cached sorted list until scores changes. Actually: Clearing the console and typing Ana in the name box logged sorting 0 times.
P10: B, because when Header is rendered outside <SettingsContext>, useContext(SettingsContext) returns null, so reading difficulty from null crashes with an error. Actually: Refreshing the page with Header outside <SettingsContext> made the page go blank and showed a null error about reading difficulty in the Console.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: Saw a blank page and an infinite loop error (Too many re-renders) in the Console inside <PlayerCard>. It happened because calling state setter during render breaks React's rule that rendering must be pure without triggering state updates. Fixed it by moving the state update out of render into an event handler or useEffect in src/bughunt/PlayerCard.jsx.
Bug 2: Saw the player name input lose focus after typing each letter so you had to click back into it. It happened because defining NameField inside PlayerCard created a brand-new component function on every render, breaking React's component-identity rule and remounting the input. Fixed it by moving NameField outside PlayerCard and passing name and setName as props.
Bug 3: Saw clicking Bonus +5 XP add only 1 XP instead of 5 XP per click. It happened because the loop called setXp(xp + 1) five times using the same stale xp value from that render, breaking state updates that rely on previous state. Fixed it by using the updater function setXp((prev) => prev + 5) so each update gets the latest XP value.
Bug 4: Saw newly earned badges appear late instead of immediately when clicking Earn a badge. It happened because mutating the array with badges.push(...) and calling setBadges(badges) kept the same array reference, breaking React's rule against mutating state so React didn't detect a state change until a later render. Fixed it by creating a new array [...prev, 'Badge ' + (prev.length + 1)] inside setBadges.
Bug 5: Saw a lone 0 under the buttons before earning any badges. It happened because {badges.length && (...)} evaluated to 0 when badges.length was 0, and JSX renders the number 0 rather than treating it as nothing. Fixed it by changing the condition to {badges.length > 0 && (...)} so nothing renders until at least one badge exists.
