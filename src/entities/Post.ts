import { Entity, ObjectIdColumn, Column } from "typeorm";
import { ObjectId } from "mongodb";

@Entity()
export class Post {
  @ObjectIdColumn()
  _id!: ObjectId;  

  @Column()
  title!: string;

  @Column()
  discription!: string;

  @Column()
  author!: string;
}
 