import { Component, inject, OnInit } from '@angular/core';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-paginatin-table',
  imports: [],
  templateUrl: './paginatin-table.html',
  styleUrl: './paginatin-table.css',
})
export class PaginatinTable implements OnInit {
  sharedservice = inject(Shared);
  myCommentDetails: any[] = [];

  // I can create in pagination study how to create in logic in pagination pages in our inside table.

  // first up all create in one variable.
  pageData: any[] = [];

  // second i can create in 3 three variable and assign an value.
  pageSize: number = 10;
  currentPage: number = 1;
  totalPage: number = 0;



  ngOnInit(): void {
    this.sharedservice.getCommentList().subscribe((_param: any) => {
      console.log(_param)
      this.myCommentDetails = _param;

      // i can create in totalpage logic:=
      this.totalPage = Math.ceil(this.myCommentDetails.length / this.pageSize);

      // calling to the function or mehtod
      this.updatePage();
    });
  }


  //  we can create in one method
  updatePage() {
 
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pageData = this.myCommentDetails.slice(start, end);
  }

  nextPage(){
    if(this.currentPage < this.totalPage){
       this.currentPage++;
       this.updatePage();
    }
  }

  prevPage(){
     if(this.currentPage > 1){
      this.currentPage--;
      this.updatePage();
     }
  }
}
