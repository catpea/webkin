const PREFIX = 'nocturna';

export class Component {

}

export function componentPrefix(name) {
  return [PREFIX, name].join('-');
}
