
class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    append(value){
        const newNode = new Node(value);
        //if the link list is empty
       if(this.head === null){
          this.head = newNode;
          this.tail = newNode;
       }
       //if the link list is not empty
       this.tail.next = newNode;
       this.tail = newNode;
       this.length++;

       return this;
    };

    prepend(value){
        const newNode = new Node(value);
        //if the linked list is not empty
        if(this.head === null){
            this.head = newNode;
            this.next = newNode;
        }

        newNode.next =  this.head;
        this.head = newNode;

        return this;
    }

    insert(index, value){
        //if the index is too large or negative
       if(index < 0 || index > this.length){
          console.error("Index out of bound");
          return undefined;
       }
        //if the insert is in the start of the link list
        if(index === 0){
          return this.prepend(value);
        }
         // if the insert is the end of the list
        if(index === this.length){
            return this.append(value);
        }

        // if the insert in the middle

        // find the leading node
        
        const leadingNode = this._traverseTOindex(index-1);
        console.log(leadingNode);
        const holdingNode = leadingNode.next;

        const newNode = new Node(value);
        leadingNode.next = newNode;
        newNode.next = holdingNode;

        this.length++;
    }

    remove(index){
        if(index === 0){
            const removedItem = this.head.value;
            this.head = this.head.next;

            if ( this.length === 1){
                this.tail = null;
            }

            this.length--;
         return removedItem;
        }
       const leadingNode = this._traverseTOindex(index-1);
       const nodeToRemove = leadingNode.next;

       leadingNode.next = nodeToRemove.next;
       
       //if removing last element of linklist

       if(leadingNode.next === null){
          this.tail = leadingNode;
       }
         
    }

    _traverseTOindex(index){
       let count = 0;
        let currentNode = this.head;

        while(count === index){
            leadingNode = currentNode.next;
            count++;
        } 

        return currentNode;
    }
    
    print(){
        let currentNode = this.head;
        // console.log(currentNode);
        let arr = [];
        while(currentNode !== null){
            arr.push(currentNode.value);
            currentNode = currentNode.next;
        }
        console.log(arr.slice().join(" => "))
    }

}

const linkList = new LinkedList();

linkList.append(1);
linkList.append(2);
linkList.append(3);
linkList.append(4);
linkList.append(6);
linkList.append(7);


linkList.print();

linkList.remove(3);
linkList.print();