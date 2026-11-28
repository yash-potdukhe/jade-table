const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// A small DOM stand-in checks tutorial behavior without requiring a browser.
// Visual rendering, focus behavior, and layout still need manual browser QA.
function setup() {
  const nodes = new Map();
  class Element {
    constructor(tag = 'div') {
      this.tagName = tag;
      this.children = [];
      this.disabled = false;
      this.textContent = '';
    }
    set innerHTML(html) {
      this.html = html;
      this.children = [];
      for (const match of html.matchAll(/id="([^"]+)"/g)) {
        nodes.set(match[1], new Element());
      }
    }
    get innerHTML() { return this.html; }
    append(...elements) { this.children.push(...elements); }
    setAttribute(key, value) { this[key] = value; }
    focus() {}
  }
  const state = {};
  const get = id => {
    if (!nodes.has(id)) nodes.set(id, new Element());
    return nodes.get(id);
  };
  const context = vm.createContext({
    document: { createElement: tag => new Element(tag) },
    $: get,
    element: () => new Element('button'),
    name: tile => String(tile),
    tile: tile => String(tile),
    page: id => { state.page = id; },
    coach: () => {},
    localStorage: {
      getItem: key => state[key] ?? null,
      setItem: (key, value) => { state[key] = value; },
    },
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/tutorial.js'), 'utf8'), context);
  const descendants = node => [node, ...node.children.flatMap(descendants)];
  const clickText = text => {
    const button = descendants(get('tutorial-demo')).find(node => node.textContent === text);
    assert(button, `Missing control: ${text}`);
    assert(!button.disabled, `Control is disabled: ${text}`);
    button.onclick();
  };
  const next = () => {
    assert(!get('tutorial-next').disabled, 'Cannot advance before completing this step');
    get('tutorial-next').onclick();
  };
  return { get, state, next, clickText, descendants };
}

test('a new learner can complete a guided hand and enter bot practice', () => {
  const { get, state, next, clickText, descendants } = setup();
  assert.equal(state.page, 'tutorial');
  next();

  // The learner must identify a valid set; an incorrect choice permits retry.
  assert(get('tutorial-next').disabled);
  const choices = descendants(get('tutorial-demo')).filter(node => node.className === 'set-choice');
  assert.equal(choices.length, 3);
  choices[0].onclick();
  assert(get('tutorial-next').disabled);
  assert.match(get('tutorial-feedback').textContent, /try again/i);
  choices[1].onclick();
  next();
  next();

  // Draw before discarding, then retain the two pairs.
  assert(get('tutorial-next').disabled);
  clickText('Draw one tile · 13 tiles');
  next();
  const tileButtons = descendants(get('tutorial-demo')).filter(node => typeof node.onclick === 'function');
  assert.equal(tileButtons.length, 5);
  tileButtons[0].onclick();
  assert(get('tutorial-next').disabled);
  assert.match(get('tutorial-feedback').textContent, /keep/i);
  tileButtons[4].onclick();
  next();

  // A second draw completes the scripted hand, followed by an explicit win.
  assert(get('tutorial-next').disabled);
  clickText('Draw your next tile');
  assert.equal(get('tutorial-next').textContent, 'Declare mahjong');
  next();
  next();
  assert.equal(state.page, 'play');
  assert.equal(state.jadeTutorialDone, '1');
});

test('the opening step lets a learner go directly to practice', () => {
  const { get, state } = setup();
  get('tutorial-back').onclick();
  assert.equal(state.page, 'play');
  assert.equal(state.jadeTutorialDone, undefined);
});
