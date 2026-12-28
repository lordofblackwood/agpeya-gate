const reader = document.getElementById('root');
const navigation = document.getElementById('passage-navigation');
const choice = document.getElementById('passage-choice');

function passageHeadings() {
  return reader.querySelectorAll('main > section.section:has(> .reading) > h2');
}

function refreshChoices() {
  const headings = passageHeadings();
  if (headings.length === choice.options.length &&
      Array.from(headings).every((heading, index) => choice.options[index].label === heading.textContent)) return;

  choice.replaceChildren(...Array.from(headings, (heading, index) =>
    new Option(heading.textContent, String(index))
  ));
}

navigation.addEventListener('submit', event => {
  event.preventDefault();
  const heading = passageHeadings()[choice.selectedIndex];
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
});

new MutationObserver(refreshChoices).observe(reader, { childList: true, subtree: true, characterData: true });
refreshChoices();
