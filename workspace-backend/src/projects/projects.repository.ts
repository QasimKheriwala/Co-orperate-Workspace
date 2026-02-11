export type ProjectEntity = {
  id: string;
  name: string;
  ownerId: string;
  createdAt: Date;
};

export interface ProjectsRepository {
  create(project: Omit<ProjectEntity, 'id' | 'createdAt'>): ProjectEntity;
  findByOwner(ownerId: string): ProjectEntity[];
}
