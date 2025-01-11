declare type Optional<Type> = Type | undefined;
declare type Nullable<Type> = Type | null;
declare type OptionalNullable<Type> = Optional<Nullable<Type>>;

declare type Tuple<Type> = [Type, ...Array<Type>];
