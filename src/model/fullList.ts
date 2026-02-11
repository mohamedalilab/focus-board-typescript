import ListItem, { type Item } from "./ListItem";

// Interface to define the structure and methods of the List
interface List {
  list: Item[];
  load(): void;
  save(): void;
  clearList(): void;
  addItem(itemObj: Item): void;
  removeItem(id: string): void;
  checkItem(id: string): void;
}

// here we manage the entire of ListItems
export default class FullList implements List {
  // Singleton instance for create only one list in the app:
  static instance: FullList = new FullList();
  private constructor(private _list: Item[] = []) {}

  // Get all items
  get list(): Item[] {
    return this._list;
  }
  // [1] Load list of items from localStorage
  load(): void {
    // 1. get items from localStorage
    const data: string | null = localStorage.getItem("todo-list");
    // 2. check if items exist
    if (typeof data !== "string") return;
    // 3. parse json string
    const allItems: { _id: string; _item: string; _checked: boolean }[] =
      JSON.parse(data);
    // 4. create instance of [ListItem] for each item and add it to [FullList]
    allItems.forEach((item) => {
      const newItem = new ListItem(item._id, item._item, item._checked);
      FullList.instance.addItem(newItem);
    });
  }
  // [2] Save current list to localStorage
  save(): void {
    localStorage.setItem("todo-list", JSON.stringify(this._list));
  }
  // [3] Remove all items from the list
  clearList(): void {
    // 1. remove all items by make list empty []
    this._list = [];
    // 2. then save the list
    this.save();
  }
  // [4] Add a new item to the list
  addItem(itemObj: Item): void {
    // 1. creat new instance of ListItem for new item
    const newItem = new ListItem(itemObj.id, itemObj.item, itemObj.checked);
    // 2. add item to the list
    this._list.push(newItem);
    // 3. then save the list
    this.save();
  }
  // [5] Remove an item by id
  removeItem(id: string): void {
    // 1. filter items using id of target item
    this._list = this._list.filter((item) => item.id !== id);
    // 2. then save the list
    this.save();
  }
  // [6] Toggle the checked status of any item by id
  checkItem(id: string): void {
    // 1. find item by id
    const targetItem = this._list.find((item) => item.id === id);
    // 2. check if exist and toggle checked
    if (targetItem) {
      targetItem.checked = !targetItem.checked;
    }
    // 3. then save the list
    this.save();
  }
}
