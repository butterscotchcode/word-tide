// Word Tide — the word list and letter values. Every word here is hand-written
// from common English (no copied commercial list). 3-8 letters; the rack deals
// from the same everyday vocabulary, so a fair rack usually holds a word.
export const WORDS = [
  // 3 letters
  'act', 'age', 'air', 'all', 'and', 'ant', 'ape', 'arc', 'arm', 'art', 'ash', 'ask', 'ate',
  'bag', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg', 'bet', 'big', 'bin', 'bit', 'bow', 'box', 'boy', 'bud', 'bug', 'bun', 'bus', 'but', 'buy',
  'can', 'cap', 'car', 'cat', 'cod', 'cog', 'con', 'cow', 'cox', 'cry', 'cub', 'cue', 'cup', 'cut',
  'dab', 'dad', 'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim', 'din', 'dip', 'dog', 'dot', 'dry', 'dub', 'due', 'dug',
  'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk', 'elm', 'end', 'era', 'eve', 'eye',
  'fan', 'far', 'fat', 'fax', 'fed', 'fee', 'fen', 'few', 'fig', 'fin', 'fir', 'fit', 'fix', 'flu', 'fly', 'fog', 'for', 'fox', 'fry', 'fun', 'fur',
  'gab', 'gag', 'gal', 'gap', 'gas', 'gem', 'get', 'gig', 'gin', 'god', 'got', 'gum', 'gun', 'gut', 'guy',
  'ham', 'has', 'hat', 'hay', 'hen', 'her', 'hey', 'hid', 'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub', 'hue', 'hug', 'hum', 'hut',
  'ice', 'icy', 'ill', 'ink', 'inn', 'ion', 'its',
  'jam', 'jar', 'jaw', 'jay', 'jet', 'job', 'jog', 'joy', 'jug',
  'keg', 'ken', 'key', 'kid', 'kin', 'kip', 'kit',
  'lab', 'lad', 'lag', 'lam', 'lap', 'law', 'lay', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low',
  'mad', 'man', 'map', 'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom', 'mud', 'mug', 'mum',
  'nap', 'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nun', 'nut',
  'oak', 'oar', 'oat', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'our', 'out', 'owl', 'own',
  'pad', 'pan', 'par', 'pat', 'paw', 'pay', 'pea', 'pen', 'per', 'pet', 'pie', 'pig', 'pin', 'pit', 'pod', 'pop', 'pot', 'pow', 'pro', 'pry', 'pub', 'pun', 'put',
  'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'row', 'rub', 'rug', 'rum', 'run', 'rut',
  'sad', 'sap', 'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip', 'sir', 'sit', 'six', 'ski', 'sky', 'sly', 'sob', 'son', 'sow', 'soy', 'spa', 'spy', 'sub', 'sun',
  'tab', 'tan', 'tap', 'tar', 'tea', 'ted', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton', 'top', 'tow', 'toy', 'try', 'tub', 'tug', 'two',
  'use', 'van', 'vat', 'vet', 'via', 'vow', 'vow',
  'wag', 'war', 'was', 'wax', 'way', 'web', 'wed', 'wet', 'who', 'why', 'wig', 'win', 'wit', 'wok', 'won', 'woe',
  'yak', 'yam', 'yap', 'yaw', 'yes', 'yet', 'you',
  'zap', 'zip', 'zoo',
  // 4 letters
  'able', 'acid', 'acre', 'aged', 'aide', 'airy', 'also', 'alto', 'alum', 'amid', 'arch', 'area', 'army', 'atom',
  'baby', 'back', 'bake', 'bald', 'ball', 'band', 'bank', 'bare', 'bark', 'barn', 'base', 'bash', 'bath', 'beak', 'beam', 'bean', 'bear', 'beat', 'beef', 'been', 'beer', 'bell', 'belt', 'bend', 'bent', 'best', 'beta', 'bike', 'bill', 'bird', 'bite', 'blew', 'blow', 'blue', 'boat', 'body', 'boil', 'bold', 'bolt', 'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk', 'bull', 'bump', 'burn', 'bush', 'busy', 'butt',
  'cage', 'cake', 'calf', 'call', 'calm', 'came', 'camp', 'cane', 'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'cent', 'chap', 'chat', 'chef', 'chew', 'chin', 'chip', 'chop', 'city', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coil', 'coin', 'cold', 'colt', 'comb', 'come', 'cone', 'cook', 'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop', 'crow', 'cube', 'cuff', 'cure', 'curl', 'cute',
  'damp', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'days', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'dell', 'demo', 'dent', 'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'ding', 'dirt', 'dish', 'dive', 'dock', 'does', 'doll', 'dome', 'done', 'doom', 'door', 'dose', 'dove', 'down', 'doze', 'drag', 'draw', 'drew', 'drip', 'drop', 'drum', 'duck', 'dude', 'dull', 'dumb', 'dump', 'dune', 'dust', 'duty',
  'each', 'eager', 'eagle', 'early', 'earn', 'ears', 'ease', 'east', 'easy', 'eats', 'echo', 'edge', 'edit', 'else', 'emit', 'end', 'envy', 'epic', 'era', 'even', 'ever', 'evil', 'exam', 'exit',
  'face', 'fact', 'fade', 'fail', 'fair', 'fall', 'fame', 'fare', 'farm', 'fast', 'fate', 'fear', 'feat', 'feed', 'feel', 'feet', 'fell', 'felt', 'fence', 'fern', 'fetch', 'fever', 'few', 'fief', 'fig', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish', 'fist', 'fit', 'five', 'flag', 'flap', 'flat', 'fled', 'flee', 'flew', 'flex', 'flip', 'flow', 'foam', 'foil', 'fold', 'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fork', 'form', 'fort', 'foul', 'four', 'fowl', 'free', 'frog', 'from', 'fuel', 'full', 'fund', 'funk', 'fuss',
  'gain', 'gala', 'game', 'gap', 'garb', 'gas', 'gate', 'gave', 'gaze', 'gear', 'gem', 'gene', 'germ', 'gift', 'gill', 'girl', 'give', 'glad', 'glee', 'glen', 'glow', 'glue', 'goal', 'goat', 'gods', 'goes', 'gold', 'golf', 'gone', 'gong', 'good', 'gore', 'gown', 'grab', 'gram', 'gray', 'grid', 'grim', 'grin', 'grip', 'grit', 'grow', 'grub', 'gulf', 'gull', 'gulp', 'gums', 'guru', 'gust', 'guts',
  'habit', 'hail', 'hair', 'half', 'hall', 'halt', 'hand', 'hang', 'hard', 'harm', 'harp', 'hat', 'hate', 'haul', 'have', 'hawk', 'haze', 'head', 'heal', 'heap', 'hear', 'heat', 'heel', 'held', 'hell', 'helm', 'help', 'herb', 'herd', 'here', 'hero', 'hide', 'high', 'hill', 'hint', 'hire', 'hiss', 'hits', 'hoax', 'hobby', 'hold', 'hole', 'holy', 'home', 'honest', 'hood', 'hook', 'hope', 'horn', 'horse', 'hose', 'host', 'hour', 'huge', 'hull', 'hunt', 'hurl', 'hurt', 'hush', 'hut',
  'ice', 'icon', 'idea', 'idle', 'inch', 'info', 'into', 'iron', 'isle', 'itch', 'item',
  'jail', 'jazz', 'jeans', 'jerk', 'jest', 'jewel', 'jobs', 'join', 'joke', 'jolly', 'jump', 'junk', 'jury', 'just',
  'keen', 'keep', 'kept', 'kick', 'kids', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee', 'knew', 'knit', 'knot', 'know',
  'lace', 'lack', 'lady', 'laid', 'lake', 'lamp', 'land', 'lane', 'lap', 'lash', 'last', 'late', 'lawn', 'lazy', 'lead', 'leaf', 'leak', 'lean', 'leap', 'learn', 'lease', 'least', 'leave', 'led', 'left', 'leg', 'lend', 'lens', 'lent', 'less', 'let', 'lid', 'lie', 'life', 'lift', 'light', 'like', 'limb', 'lime', 'line', 'link', 'lion', 'lips', 'list', 'live', 'load', 'loan', 'lock', 'loft', 'log', 'lone', 'long', 'look', 'loom', 'loop', 'loose', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'low', 'luck', 'lump', 'lunch', 'lung', 'lure', 'lush', 'lust',
  'made', 'mage', 'maid', 'mail', 'main', 'make', 'male', 'mall', 'malt', 'mama', 'man', 'many', 'map', 'march', 'mare', 'mark', 'mash', 'mask', 'mass', 'mast', 'mat', 'mate', 'math', 'maze', 'mead', 'meal', 'mean', 'meat', 'meek', 'meet', 'melt', 'memo', 'men', 'mend', 'menu', 'meow', 'mere', 'mess', 'metal', 'meter', 'mew', 'mice', 'mid', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'mini', 'mint', 'mire', 'miss', 'mist', 'mix', 'moan', 'mock', 'mode', 'mold', 'mole', 'mom', 'monk', 'mood', 'moon', 'moor', 'mop', 'more', 'morn', 'mosaic', 'moss', 'most', 'moth', 'move', 'much', 'mud', 'mug', 'mule', 'mull', 'mush', 'must', 'mute', 'mutt',
  'nail', 'name', 'nap', 'naps', 'narrow', 'nasty', 'navy', 'near', 'neat', 'neck', 'need', 'nest', 'net', 'never', 'new', 'news', 'next', 'nice', 'nick', 'night', 'nine', 'noble', 'nod', 'noise', 'none', 'noon', 'nope', 'norm', 'nose', 'note', 'noun', 'nova', 'now', 'nude', 'nuke', 'null', 'numb', 'nurse', 'nut',
  'oak', 'oar', 'oath', 'obey', 'odd', 'odds', 'off', 'often', 'oil', 'okay', 'old', 'olive', 'once', 'one', 'only', 'onto', 'open', 'opt', 'oral', 'orbit', 'orchard', 'order', 'organ', 'other', 'otter', 'ought', 'ounce', 'our', 'out', 'oven', 'over', 'owe', 'owl', 'own', 'oxen',
  'pace', 'pack', 'pad', 'page', 'paid', 'pain', 'paint', 'pair', 'pale', 'palm', 'pan', 'pane', 'pang', 'panic', 'papa', 'paper', 'par', 'park', 'part', 'pass', 'past', 'pat', 'patch', 'path', 'paw', 'pay', 'peace', 'peach', 'peak', 'pear', 'peck', 'peek', 'peel', 'peer', 'peg', 'pen', 'pencil', 'penny', 'pep', 'per', 'perfect', 'perform', 'perhaps', 'period', 'permit', 'person', 'pet', 'phone', 'photo', 'phrase', 'pick', 'picnic', 'pie', 'piece', 'pig', 'pile', 'pill', 'pilot', 'pin', 'pine', 'pink', 'pint', 'pioneer', 'pipe', 'pit', 'pitch', 'pity', 'place', 'plain', 'plan', 'plane', 'plant', 'plate', 'play', 'plead', 'please', 'pledge', 'plenty', 'plot', 'plug', 'plum', 'plus', 'pocket', 'poem', 'poet', 'point', 'pole', 'police', 'polish', 'pond', 'pool', 'poor', 'pop', 'porch', 'pork', 'port', 'pose', 'post', 'pot', 'pouch', 'pound', 'pour', 'power', 'praise', 'pray', 'prefer', 'pretty', 'price', 'pride', 'priest', 'prime', 'print', 'prior', 'prize', 'probe', 'proud', 'prove', 'prowl', 'prune', 'pub', 'public', 'pudding', 'puff', 'pull', 'pulp', 'pulse', 'pump', 'punch', 'pupil', 'pure', 'purple', 'purpose', 'purse', 'push', 'put', 'puzzle',
  'quack', 'quaint', 'quake', 'queen', 'query', 'quest', 'quick', 'quiet', 'quilt', 'quit', 'quiz', 'quota', 'quote',
  'rabbit', 'race', 'rack', 'radar', 'radio', 'rage', 'raid', 'rail', 'rain', 'raise', 'rally', 'ramp', 'ranch', 'range', 'rank', 'rapid', 'rare', 'rash', 'rat', 'rate', 'rather', 'ratio', 'rattle', 'raw', 'ray', 'reach', 'react', 'read', 'ready', 'real', 'realm', 'rear', 'reason', 'rebel', 'recall', 'recent', 'recipe', 'record', 'red', 'reed', 'reef', 'reel', 'refer', 'reform', 'refuse', 'regard', 'region', 'regret', 'regular', 'reign', 'reject', 'relax', 'relay', 'release', 'relief', 'rely', 'remain', 'remark', 'remedy', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'reply', 'report', 'rescue', 'resist', 'resort', 'rest', 'result', 'retire', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'ridge', 'rifle', 'right', 'rigid', 'ring', 'riot', 'rip', 'rise', 'risk', 'river', 'road', 'roar', 'roast', 'robe', 'rock', 'rocket', 'rod', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'row', 'royal', 'rub', 'rude', 'rug', 'ruin', 'rule', 'run', 'rural', 'rush', 'rust',
  'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sand', 'sane', 'sang', 'sank', 'sap', 'sardine', 'sash', 'sat', 'save', 'saw', 'say', 'scale', 'scan', 'scar', 'scare', 'scene', 'scent', 'school', 'science', 'scope', 'score', 'scout', 'scrap', 'scream', 'screen', 'screw', 'sea', 'seal', 'seam', 'search', 'season', 'seat', 'second', 'secret', 'section', 'sector', 'secure', 'see', 'seed', 'seek', 'seem', 'seen', 'seep', 'select', 'self', 'sell', 'send', 'sense', 'sent', 'serve', 'set', 'seven', 'several', 'sew', 'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep', 'sheet', 'shelf', 'shell', 'shelter', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short', 'shot', 'should', 'shout', 'show', 'shower', 'shut', 'sick', 'side', 'sigh', 'sight', 'sign', 'signal', 'silence', 'silk', 'silly', 'silver', 'similar', 'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'situation', 'six', 'size', 'skate', 'ski', 'skill', 'skin', 'skirt', 'sky', 'slave', 'sleep', 'slice', 'slide', 'slight', 'slim', 'slip', 'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snap', 'snow', 'so', 'soap', 'soccer', 'social', 'sock', 'soft', 'soil', 'solar', 'sold', 'soldier', 'solid', 'solve', 'some', 'son', 'song', 'soon', 'sore', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'speak', 'special', 'speech', 'speed', 'spell', 'spend', 'spice', 'spill', 'spin', 'spirit', 'spite', 'split', 'spoke', 'spoon', 'sport', 'spot', 'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stain', 'stair', 'stake', 'stall', 'stand', 'star', 'stare', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir', 'stock', 'stomach', 'stone', 'stood', 'stop', 'store', 'storm', 'story', 'stove', 'straight', 'strange', 'strap', 'straw', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike', 'string', 'strip', 'stroke', 'strong', 'struck', 'struggle', 'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'subtle', 'suburb', 'such', 'sudden', 'suffer', 'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply', 'support', 'suppose', 'sure', 'surface', 'surge', 'surprise', 'surround', 'survey', 'survive', 'suspect', 'swallow', 'swear', 'sweat', 'sweep', 'sweet', 'swim', 'swing', 'switch', 'sword', 'symbol', 'symptom', 'system',
  'table', 'tackle', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tap', 'tape', 'target', 'task', 'taste', 'tax', 'taxi', 'teach', 'team', 'tear', 'teeth', 'tell', 'temper', 'temple', 'tend', 'tennis', 'tent', 'term', 'terrible', 'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them', 'theme', 'then', 'theory', 'there', 'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'this', 'thorough', 'those', 'though', 'thought', 'thread', 'threat', 'three', 'throat', 'through', 'throw', 'thumb', 'thus', 'ticket', 'tide', 'tie', 'tight', 'tile', 'till', 'time', 'tin', 'tiny', 'tip', 'tire', 'tired', 'tissue', 'title', 'toast', 'today', 'toe', 'together', 'toilet', 'told', 'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth', 'top', 'topic', 'total', 'touch', 'tough', 'tour', 'toward', 'towel', 'tower', 'town', 'toy', 'trace', 'track', 'trade', 'traffic', 'trail', 'train', 'transfer', 'trap', 'travel', 'tray', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'tried', 'trip', 'troop', 'trouble', 'truck', 'true', 'truly', 'trunk', 'trust', 'truth', 'try', 'tube', 'tune', 'tunnel', 'turn', 'tutor', 'twelve', 'twenty', 'twice', 'twin', 'two', 'type', 'typical',
  'ugly', 'umbrella', 'unable', 'uncle', 'under', 'understand', 'unhappy', 'union', 'unit', 'unite', 'unity', 'unless', 'until', 'up', 'upon', 'upper', 'upset', 'urban', 'urge', 'us', 'use', 'used', 'useful', 'usual', 'usually',
  'vacation', 'valley', 'valuable', 'value', 'van', 'various', 'vary', 'vast', 'vegetable', 'vehicle', 'venture', 'verb', 'verse', 'version', 'very', 'vessel', 'veteran', 'via', 'victim', 'victory', 'video', 'view', 'village', 'violin', 'violent', 'virtual', 'virus', 'visible', 'vision', 'visit', 'visual', 'voice', 'volume', 'vote',
  'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn', 'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth', 'wear', 'weather', 'web', 'wedding', 'week', 'weekend', 'weigh', 'weight', 'welcome', 'well', 'west', 'wet', 'whale', 'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whisper', 'white', 'who', 'whole', 'whom', 'whose', 'why', 'wide', 'widely', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without', 'witness', 'wolf', 'woman', 'women', 'wonder', 'wood', 'wooden', 'wool', 'word', 'work', 'worker', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'wrist', 'write', 'writer', 'wrong',
  'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young', 'your', 'youth',
  'zero', 'zone', 'zoo',
];

export const WORD_SET = new Set(WORDS);

/** Scrabble-style letter values. */
export const LETTER_POINTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

export const RARE_LETTERS = new Set(['J', 'Q', 'X', 'Z']);

/** Weighted letter deals, roughly English frequency, so racks stay playable. */
const LETTER_BAG = [
  ['A', 9], ['B', 2], ['C', 2], ['D', 4], ['E', 12], ['F', 2], ['G', 3], ['H', 2],
  ['I', 9], ['J', 1], ['K', 1], ['L', 4], ['M', 2], ['N', 6], ['O', 8], ['P', 2],
  ['Q', 1], ['R', 6], ['S', 4], ['T', 6], ['U', 4], ['V', 2], ['W', 2], ['X', 1],
  ['Y', 2], ['Z', 1],
];
const BAG_TOTAL = LETTER_BAG.reduce((sum, [, weight]) => sum + weight, 0);

/** One random letter, weighted by everyday frequency. */
export function dealLetter(rng) {
  let roll = rng() * BAG_TOTAL;
  for (const [letter, weight] of LETTER_BAG) {
    roll -= weight;
    if (roll < 0) return letter;
  }
  return 'E';
}

/** True when the word is in the list and within the length gate. */
export function isWord(word) {
  return word.length >= 3 && word.length <= 8 && WORD_SET.has(word.toLowerCase());
}

/**
 * True when `word` can be spelled from the given tile letters, each tile used
 * at most once. The autopilot uses this to find a real play on the rack.
 */
export function formable(word, letters) {
  const pool = letters.slice();
  for (const ch of word.toUpperCase()) {
    const at = pool.indexOf(ch);
    if (at === -1) return false;
    pool.splice(at, 1);
  }
  return true;
}

/** The rack letters that can spell at least one word in the list. */
export function anyPlayable(letters) {
  for (const word of WORDS) {
    if (word.length <= letters.length && formable(word, letters)) return true;
  }
  return false;
}
